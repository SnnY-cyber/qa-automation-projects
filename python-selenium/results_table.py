"""Prints a check by user table from the pytest report, on the GitHub run page too."""
import json
import os
import re
import sys
import xml.etree.ElementTree as ET

table = {}
for case in ET.parse(sys.argv[1]).getroot().iter('testcase'):
    match = re.fullmatch(r'(test_\w+)\[(\w+_user)\]', case.get('name'))
    if not match or not case.get('classname').endswith('test_store_users'):
        continue
    failed = case.find('failure') is not None or case.find('error') is not None
    known = case.find('skipped') is not None
    table.setdefault(match[1], {})[match[2]] = 'bug' if known else 'new failure' if failed else 'pass'

users = list(next(iter(table.values())))
lines = ['| Check | ' + ' | '.join(users) + ' |', '|---' * (len(users) + 1) + '|']
lines += [f"| {check} | " + ' | '.join(row.get(user, '-') for user in users) + ' |' for check, row in table.items()]
print('\n'.join(lines))
if 'GITHUB_STEP_SUMMARY' in os.environ:
    with open(os.environ['GITHUB_STEP_SUMMARY'], 'a') as summary:
        summary.write('\n'.join(lines) + '\n')
    print('::notice title=Selenium results::' + json.dumps(table))
    messages = {c.get('name'): c.find('failure').get('message', '')[:170] for c in ET.parse(sys.argv[1]).getroot().iter('testcase') if c.find('failure') is not None}
    if messages:
        print('::notice title=Failure messages::' + json.dumps(messages).replace('\n', ' '))
