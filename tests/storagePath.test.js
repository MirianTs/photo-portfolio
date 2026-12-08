import { test } from 'node:test'
import assert from 'node:assert/strict'
import { safePathPart } from '../src/lib/storagePath.js'

test('keeps safe file names unchanged', () => {
  assert.equal(safePathPart('IMG_0042.jpeg'), 'IMG_0042.jpeg')
})

test('replaces spaces and runs of unsafe characters with one dash', () => {
  assert.equal(safePathPart('WhatsApp Image (1).jpeg'), 'WhatsApp-Image-1-.jpeg')
})

test('replaces non-Latin letters', () => {
  assert.equal(safePathPart('ბუნება'), 'file')
  assert.equal(safePathPart('ქუჩა street'), 'street')
})

test('trims leading and trailing dashes', () => {
  assert.equal(safePathPart('  nature  '), 'nature')
})

test('falls back to "file" when nothing safe is left', () => {
  assert.equal(safePathPart(''), 'file')
  assert.equal(safePathPart('***'), 'file')
})

test('keeps letter case, dots, underscores and dashes', () => {
  assert.equal(safePathPart('My.Photo_v2-final.PNG'), 'My.Photo_v2-final.PNG')
})

test('turns path separators into dashes so a name cannot escape its folder', () => {
  assert.equal(safePathPart('../../etc/passwd'), '..-..-etc-passwd')
  assert.equal(safePathPart('a/b\\c'), 'a-b-c')
})
