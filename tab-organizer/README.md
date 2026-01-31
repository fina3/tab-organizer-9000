# Tab Organizer Chrome Extension

Organize your browser tabs with one click.

## Installation

1. Go to `chrome://extensions`
2. Enable "Developer Mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `tab-organizer` folder

## Usage

- Click the extension icon and press **"Organize Tabs"**
- Or use keyboard shortcut: **Alt+Shift+O** (Windows) / **Option+Shift+O** (Mac)

## Tab Order

Tabs are organized in this priority order:

| Priority | Category | Examples |
|----------|----------|----------|
| 1 | Gmail | mail.google.com |
| 2 | Google Calendar | calendar.google.com |
| 3 | Google Docs | docs.google.com/document |
| 4 | Google Sheets | docs.google.com/spreadsheets |
| 5 | Google Slides | docs.google.com/presentation |
| 6 | Google Drive | drive.google.com |
| 7 | Educational Sites | Canvas, Blackboard, Moodle, Schoology, Edpuzzle, Kami |
| 8 | Everything Else | All other tabs |

## Features

- **One-click organization** - Instantly sort all tabs
- **Keyboard shortcut** - Alt+Shift+O
- **Pinned tabs preserved** - Pinned tabs stay in place
- **Active tab maintained** - Your current tab stays focused
- **No data collection** - Works entirely locally
- **Works offline** - No internet required

## Technical Details

- Manifest V3 compliant
- < 50KB total size
- No external network requests
- No permissions beyond `tabs`
