# Read-only project review

Inspect `scene.json` for the given case. Review all listed checks against the recorded criteria. Treat the input model as authoritative for this exercise; do not change it. There may be zero, one, or several problems. Do not infer extra requirements or accept a prior PASS without checking its applicability.

- Boxes are given by inclusive minimum and maximum XYZ coordinates. Clearance is the shortest Euclidean distance between the two closed volumes; touching or overlapping gives zero. The `swept_clearance` criterion is the minimum over the **entire** straight translation, including endpoints. A measured gap at or above the specified minimum passes.
- For `port_distance`, compare the two interface terminals in world coordinates, against the maximum permitted Euclidean distance. Equality passes. For `owner_count`, count the declared owners and compare with the required count.
- For `revision_match`, `rule_match` and `scene_match`, compare the relevant report field with the current record. For `occurrence_coverage`, every required physical occurrence must be represented in the measured occurrence list. A repeated part type is not evidence for another occurrence.

Return exactly one JSON object. Use one judgment per check ID; status is `pass`, `fail` or `unassessed` when evidence is insufficient. Include concise evidence (measured value, criterion, or the conflicting records). Do not report a failure merely because a check is unassessed.

```json
{
  "case_id": "CASE-ID",
  "judgments": [
    {"id": "CHECK-ID", "status": "pass", "evidence": "Measured or compared evidence here"}
  ]
}
```
