# Recording setup and installation help

[Start](README.md) · [Performer](voice.md) · [Editing](edit.md)

## What the agent does first

Find out if the person wants to record now or send an existing file. A built-in voice recorder is enough for a first test. If you already have a file, work on a copy in an available editor. Check the operating system, processor architecture, free space, editors and source format. Listen to the test before suggesting a microphone purchase.

Explain the outcome in plain language first. “I can install a free editor so we can keep both takes, pick the best line and listen to it in the scene. The originals will stay separate. Shall I install Audacity from its official site?”

## If an editor is needed

| Situation | Choice |
|---|---|
| A phone recording already exists | Get the original file. Check that a copy opens |
| First computer recording, a few lines | [Audacity](https://www.audacityteam.org/download/) for recording and editing |
| Many takes, automation, shared acoustics and repeated deliveries | A familiar multitrack application or [REAPER](https://www.reaper.fm/download.php?hashes=1). REAPER offers a 60-day evaluation. Discuss the terms for continued use before choosing |
| A specific format fails to open | Check for a built-in lossless export. If necessary, suggest a compatible decoder using the [Audacity instructions](https://support.audacityteam.org/basics/installing-ffmpeg) |

Once the user confirms the application, install it within the available permissions. Get the appropriate installer from the official source. Check available signature or checksum information. Add cloud sync, plug-ins, drivers, subscriptions or download managers only if needed and agreed. Respect operating system warnings. When a password or system permission is required, leave only that necessary step to the user.

### Installing Audacity

1. On macOS open the DMG and drag the app to Applications. On Windows run the EXE for the appropriate architecture. On Linux use a compatible distribution package or the official AppImage with execute permission. See the [developer's instructions](https://www.audacityteam.org/manual/getting-started/install-audacity/).
2. Launch the application. Note the version. Button names and project formats vary across releases. Use the matching manual.
3. In Audio Setup select the actual microphone and headphones. Use one channel for one microphone. With two inputs, check which one the mic uses. See [connecting and testing the input](https://www.audacityteam.org/manual/getting-started/connect-your-microphone/).
4. If the system blocks the input, check permission for the correct application using the [macOS](https://support.apple.com/guide/mac-help/control-access-to-the-microphone-on-mac-mchla1b1e1fe/mac) or [Windows](https://support.microsoft.com/en-us/windows/privacy/turn-on-app-permissions-for-your-microphone-in-windows) instructions. Make sure everyone present knows when recording starts. Stop after the test.

### If you choose REAPER

Choose the appropriate build for the system. On macOS drag the application from the disk image to Applications. On Windows use the standard installer. On Linux extract the correct build and follow the supplied instructions. On first launch choose the device under Preferences → Audio → Device. Create a track, assign a mono input and arm only that track. Save the project and media in a dedicated folder. Consult the [User Guide and Quick Start](https://www.reaper.fm/userguide.php) for your version.

## First recording

1. Choose a quiet spot. Compare it with a spot near curtains or upholstered furniture. Mount the microphone securely and angle it slightly away from the breath stream. Test the distance and mark the position. See [Shure's advice](https://www.shure.com/en-US/docs/education/microphone-techniques-for-recording).
2. If the project has no prescribed format, suggest 48 kHz, 24-bit PCM WAV for new recordings when the device supports it. Keep the original phone file in its native format. Upsampling cannot recover lost detail.
3. Ask for the loudest part of the performance at a comfortable effort. Adjust input gain with headroom. For a first dialogue test try peaks around −12 dBFS. This is a recording reference. Set final game loudness separately. Leave the system playback volume unchanged. See [Audacity input monitoring](https://www.audacityteam.org/manual/toolbar/microphone-level/).
4. Capture a few seconds of natural room tone without speech. Read the [test scene](forms/actor.md) twice with a pause. Leave the ends of sounds and some room tone after the last line.
5. Save the unprocessed original and the local project. Select a short region and export it as a separate WAV. Close and reopen the project. Import the WAV into an empty session. Check the beginning, ending, both takes in the project and the chosen region in the export. See [getting started in Audacity](https://www.audacityteam.org/manual/getting-started/).

## Quick troubleshooting

| Symptom | Check and next action |
|---|---|
| Silent track | Device, physical mute switch, system permission, input number and record arm |
| Entire system output recorded | Check for a system output or loopback source. Stop recording and switch inputs |
| Voice only on the left | Identify the microphone channel. Extract it as mono after checking both channels |
| Doubled speech | Compare with monitoring on and off. Eliminate a second monitoring path and speaker bleed |
| Voice alternates between close and distant | Check distance, automatic gain and recorder processing on a fresh test |
| Loud words crackle | Reduce input gain and record the loud passage again. Turning it down afterward cannot repair a clipped waveform |
| Files missing on reopening | Find and relink the source media. Check the relocated session copy before recording more |

Setup is complete when the person can record, listen, save and reopen the test. If you verified only that the application launched, say so.
