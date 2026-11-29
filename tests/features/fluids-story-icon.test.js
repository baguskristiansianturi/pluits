import test from 'node:test';
import assert from 'node:assert/strict';
import { fluidsIcon } from '../../src/features/fluids-messaging/fluids-icons.js';
import { ICON_REGISTRY, renderIcon } from '../../src/design-system/icons.js';

test('Pesan Story tab uses the canonical PLUITS story-card icon, not an Instagram camera glyph', () => {
  const story = fluidsIcon('story');
  assert.ok(ICON_REGISTRY.some((entry) => entry.name === 'story' && entry.id === 'ICO-PLU-STORY'));
  assert.equal(story, renderIcon('story', 'fluids-icon'));
  assert.match(story, /class="ui-icon fluids-icon"/);
  assert.match(story, /M7 4\.5h9a2 2 0 0 1 2 2v11/);
  assert.match(story, /\.9 2\.3 2\.3\.9-2\.3\.9/);
  assert.doesNotMatch(story, /<circle cx="12" cy="12" r="3\.5"/);
});
