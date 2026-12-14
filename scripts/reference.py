"""Independent Python checks on shared fixture draws; no third-party dependencies.

This checks rubric, selection, confusion counts, capacity bounds and work regret.
It is not an independent implementation of the random-draw generator.
"""
import json
import math
from pathlib import Path

fixture = json.loads((Path(__file__).parent.parent / 'tests/fixtures/baseline.json').read_text())
config, people, expected = fixture['config'], fixture['draws'], fixture['expected']
weights = (.35, .25, .2, .2)
for p in people:
    p['score'] = 25 * sum(w * d for w, d in zip(weights, p['dimensions']))
    assert math.isclose(p['score'], p['work'], abs_tol=1e-10)
    p['pass'] = p['score'] >= config['threshold'] and p['dimensions'][0] >= 3
selected = sorted(people, key=lambda p: (-p['interview'], p['tie']))[:config['k']]
ids = {p['id'] for p in selected}
assert ids == {p['id'] for p in people if p['selected']}
tp = sum(p['pass'] for p in selected)
fp = config['k'] - tp
fn = sum(p['pass'] for p in people if p['id'] not in ids)
tn = config['n'] - config['k'] - fn
for name, value in [('tp', tp), ('fp', fp), ('fn', fn), ('tn', tn)]:
    assert expected[name] == value, name
assert expected['avoidable'] == min(config['k'], tp + fn) - tp
assert expected['unavoidable'] == max(0, tp + fn - config['k'])
best = sorted(people, key=lambda p: (-p['score'], p['tie']))[:config['k']]
regret = (sum(p['score'] for p in best) - sum(p['score'] for p in selected)) / config['k']
assert math.isclose(expected['regret'], regret, abs_tol=1e-10)
for row in fixture['employer']:
    if not row['selected']:
        assert all(row[k] is None for k in ['work', 'correctness', 'qualified', 'appraisal'])
print('Python reference: shared rubric, selection, counts, bounds, regret and masks match.')
