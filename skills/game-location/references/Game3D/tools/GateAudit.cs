#if UNITY_EDITOR
using System;
using System.Collections.Generic;
using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace Game3D.Editor
{
    public static class GateAudit
    {
        [Serializable]
        public class Item
        {
            public string name, kind;
            public float[] lo, hi;
        }

        [Serializable]
        public class Report
        {
            public string id = "GATE-01", revision = "R1", frame = "UNITY", unit = "m", source;
            public int probes;
            public List<Item> items = new List<Item>();
            public List<string> issues = new List<string>();

            public void Add(Component component, string kind, Bounds bounds)
            {
                var a = bounds.min;
                var b = bounds.max;
                if (!(a.x < b.x && a.y < b.y && a.z < b.z))
                    issues.Add("Empty bounds " + component.name);
                items.Add(new Item {
                    name = component.gameObject.name, kind = kind,
                    lo = new[] { a.x, a.y, a.z }, hi = new[] { b.x, b.y, b.z }
                });
            }
        }

        static void Block(string name, Vector3 center, Vector3 size)
        {
            var obj = GameObject.CreatePrimitive(PrimitiveType.Cube);
            obj.name = name;
            obj.transform.position = center;
            obj.transform.localScale = size;
        }

        [MenuItem("Tools/Game3D/Create gate in empty scene")]
        public static void Create()
        {
            var scene = SceneManager.GetActiveScene();
            if (EditorApplication.isPlayingOrWillChangePlaymode || SceneManager.sceneCount != 1 ||
                scene.rootCount != 0 || PrefabStageUtility.GetCurrentPrefabStage() != null)
                throw new InvalidOperationException("Start with one empty scene in Edit Mode.");
            Block("Floor", new Vector3(0,-.1f,.5f), new Vector3(4,.2f,5));
            Block("West", new Vector3(-1.525f,1.2f,0), new Vector3(.95f,2.4f,.8f));
            Block("East", new Vector3(1.525f,1.2f,0), new Vector3(.95f,2.4f,.8f));
            Block("Lintel", new Vector3(0,2.55f,0), new Vector3(4,.3f,.8f));
            EditorSceneManager.MarkSceneDirty(scene);
        }

        static Report Inspect()
        {
            var scene = SceneManager.GetActiveScene();
            if (EditorApplication.isPlayingOrWillChangePlaymode || SceneManager.sceneCount != 1 ||
                scene.isDirty || string.IsNullOrEmpty(scene.path) ||
                PrefabStageUtility.GetCurrentPrefabStage() != null)
                throw new InvalidOperationException("Reopen one saved test scene in Edit Mode.");
            Physics.SyncTransforms();
            var report = new Report { source = scene.path };
            var ids = new HashSet<string>();
            foreach (var root in scene.GetRootGameObjects())
            foreach (var t in root.GetComponentsInChildren<Transform>(true))
            {
                var obj = t.gameObject;
                if (GameObjectUtility.GetMonoBehavioursWithMissingScriptCount(obj) != 0)
                    report.issues.Add("Missing script " + obj.name);
                var renderers = obj.GetComponents<Renderer>();
                var colliders = obj.GetComponents<Collider>();
                if (renderers.Length + colliders.Length == 0)
                {
                    if (obj.GetComponent<MeshFilter>() != null)
                        report.issues.Add("Orphan mesh " + obj.name);
                    continue;
                }
                if (!ids.Add(obj.name) || !obj.activeInHierarchy || obj.CompareTag("EditorOnly") ||
                    renderers.Length != 1 || colliders.Length != 1)
                    report.issues.Add("Expected one active renderer/collider pair " + obj.name);
                var filter = obj.GetComponent<MeshFilter>();
                foreach (var r in renderers)
                {
                    if (!(r is MeshRenderer) || !r.enabled || r.forceRenderingOff ||
                        filter == null || filter.sharedMesh == null || filter.sharedMesh.vertexCount == 0)
                        report.issues.Add("Invalid mesh " + obj.name);
                    report.Add(r, "mesh", r.bounds);
                }
                foreach (var c in colliders)
                {
                    if (!(c is BoxCollider) || !c.enabled || c.isTrigger || c.attachedRigidbody != null)
                        report.issues.Add("Expected static solid BoxCollider " + obj.name);
                    report.Add(c, "solid", c.bounds);
                }
            }
            foreach (string id in new[] { "West", "East", "Floor", "Lintel" })
                if (!ids.Contains(id)) report.issues.Add("Missing " + id);
            if (ids.Count != 4) report.issues.Add("Unexpected object count");
            // Nine samples on the centre line. A small gap isolates the floor test.
            for (int i = -4; i <= 4; ++i)
            {
                var foot = new Vector3(0, 0, i * .25f);
                if (!Physics.Raycast(foot + Vector3.up * .25f, Vector3.down,
                        out RaycastHit hit, .5f, ~0, QueryTriggerInteraction.Ignore) ||
                    hit.collider.gameObject.name != "Floor" || Mathf.Abs(hit.point.y) > .001f)
                    report.issues.Add("Floor probe " + i);
                if (Physics.CheckCapsule(foot + Vector3.up * .37f,
                        foot + Vector3.up * 1.47f, .35f, ~0, QueryTriggerInteraction.Ignore))
                    report.issues.Add("Occupied capsule " + i);
                report.probes++;
            }
            return report;
        }

        static void Write(string path)
        {
            var report = Inspect();
            using (var stream = new FileStream(path, FileMode.CreateNew, FileAccess.Write))
            using (var writer = new StreamWriter(stream))
                writer.WriteLine(JsonUtility.ToJson(report, true));
            if (report.issues.Count != 0)
                throw new InvalidOperationException(string.Join("\n", report.issues));
            Debug.Log("Gate observations written. Run check.py for dimension acceptance.");
        }

        [MenuItem("Tools/Game3D/Observe saved gate")]
        public static void Observe()
        {
            var path = EditorUtility.SaveFilePanel("New observation file", "", "unity", "json");
            if (!string.IsNullOrEmpty(path)) Write(path);
        }

        public static void Batch()
        {
            if (!Application.isBatchMode) throw new InvalidOperationException("Batch only");
            var scene = Environment.GetEnvironmentVariable("GATE_SCENE");
            var path = Environment.GetEnvironmentVariable("GATE_REPORT");
            if (string.IsNullOrEmpty(scene) || string.IsNullOrEmpty(path) ||
                !scene.StartsWith("Assets/", StringComparison.Ordinal) || !scene.EndsWith(".unity"))
                throw new ArgumentException("Set GATE_SCENE and GATE_REPORT");
            EditorSceneManager.OpenScene(scene, OpenSceneMode.Single);
            Write(path);
        }
    }
}
#endif
