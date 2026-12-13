from pathlib import Path
import xml.etree.ElementTree as ET
import json
import sys

errors = []
root = Path('force-app')
if not root.is_dir():
    errors.append('Missing force-app directory')
try:
    config = json.loads(Path('sfdx-project.json').read_text(encoding='utf-8-sig'))
    if not config.get('packageDirectories'):
        errors.append('Missing packageDirectories')
except (OSError, ValueError) as exc:
    errors.append(str(exc))
for path in [*root.rglob('*.xml'), *Path('manifest').rglob('*.xml')]:
    try:
        ET.parse(path)
    except ET.ParseError as exc:
        errors.append(f'{path}: {exc}')
for directory in root.rglob('lwc'):
    for bundle in directory.iterdir():
        if bundle.is_dir() and not bundle.name.startswith('.'):
            for suffix in ('.js', '.js-meta.xml'):
                if not (bundle / (bundle.name + suffix)).is_file():
                    errors.append(f'{bundle}: missing {bundle.name}{suffix}')
for suffix in ('.cls', '.trigger'):
    for path in root.rglob('*' + suffix):
        if not Path(str(path) + '-meta.xml').is_file():
            errors.append(f'{path}: missing metadata companion')
for error in errors:
    print(error)
print(f'Metadata structure: {len(errors)} error(s)')
sys.exit(bool(errors))
