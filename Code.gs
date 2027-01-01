/**
 * AI작업방 v0.8 — Apps Script 백엔드
 *
 * 배포: 확장 프로그램 > Apps Script 에 이 파일을 붙여넣고
 *       배포 > 새 배포 > 웹 앱 (실행: 나, 액세스: 링크가 있는 모든 사용자)
 *       개인 Google 계정은 '조직 내' 옵션이 없어 링크 공개 + 토큰 인증이 필수입니다.
 * 준비: 프로젝트 설정 > 스크립트 속성에 VIEWER_TOKEN(32자 이상 랜덤)을 저장하고,
 *       에디터에서 seedWorkspace()를 한 번 실행합니다. 루트 폴더 ID가 ROOT_ID 속성에 저장됩니다.
 *       doGet의 seed 액션은 없습니다(외부 호출 차단).
 *
 * 보안 메모:
 * - 모든 action은 checkToken_()로 VIEWER_TOKEN을 검증합니다. 토큰이 없거나 32자 미만이면 거부합니다.
 * - ROOT_ID가 가리키는 루트 폴더 아래만 읽습니다. doc/sheet/folder id는 부모 체인으로 검증합니다.
 * - 토큰을 코드에 하드코딩하지 않습니다. 쓰기 API는 없습니다. 읽기 전용입니다.
 */
var ROOT_NAME = '작업실_시안';
var MAX_DEPTH = 6;
var MAX_NODES = 3000;
var TREE_CACHE_KEY = 'viewer_tree_v1';
var TREE_CACHE_SEC = 120;

function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) || 'tree';
    checkToken_(e);
    var root = getRoot_();
    var out;
    if (action === 'tree') {
      out = { tree: getTree_(root, e.parameter.fresh === '1') };
    } else if (action === 'doc') {
      out = readDoc_(root, String(e.parameter.id || ''));
    } else if (action === 'sheet') {
      out = readSheet_(root, String(e.parameter.id || ''));
    } else if (action === 'folder') {
      out = readFolder_(root, String(e.parameter.id || ''));
    } else {
      throw new Error('알 수 없는 action: ' + action);
    }
    return json_(out);
  } catch (err) {
    return json_({ error: String(err && err.message || err) });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function checkToken_(e) {
  var expected = PropertiesService.getScriptProperties().getProperty('VIEWER_TOKEN');
  if (!expected || expected.length < 32) {
    throw new Error('VIEWER_TOKEN 스크립트 속성(32자 이상)이 설정되지 않았습니다');
  }
  var given = e && e.parameter && e.parameter.token;
  if (given !== expected) throw new Error('인증 실패');
}

function getRoot_() {
  var props = PropertiesService.getScriptProperties();
  var rootId = props.getProperty('ROOT_ID');
  if (!rootId) {
    throw new Error('ROOT_ID가 없습니다. 에디터에서 seedWorkspace()를 먼저 실행하세요');
  }
  var root = DriveApp.getFolderById(rootId);
  if (root.getName() !== ROOT_NAME) throw new Error('ROOT_ID 폴더 이름이 일치하지 않습니다');
  return root;
}

function getOrCreateRoot_() {
  var it = DriveApp.getFoldersByName(ROOT_NAME);
  if (it.hasNext()) return it.next();
  var root = DriveApp.createFolder(ROOT_NAME);
  seedInto_(root);
  return root;
}

/** 수동 시드 실행용. 이미 있으면 샘플을 중복 생성하지 않습니다. */
function seedWorkspace() {
  var root = getOrCreateRoot_();
  PropertiesService.getScriptProperties().setProperty('ROOT_ID', root.getId());
  return { ok: true, rootId: root.getId(), rootName: ROOT_NAME };
}

function getOrCreateFolder_(parent, name) {
  var it = parent.getFoldersByName(name);
  if (it.hasNext()) return it.next();
  return parent.createFolder(name);
}

function seedInto_(root) {
  var novel = getOrCreateFolder_(root, '영혼_리메이크');
  var settings = getOrCreateFolder_(novel, '설정');
  var ideas = getOrCreateFolder_(novel, '아이디어노트');

  if (!settings.getFilesByName('기획서 샘플').hasNext()) {
    var plan = DocumentApp.create('기획서 샘플');
    var b = plan.getBody();
    b.appendParagraph('기획서 샘플').setHeading(DocumentApp.ParagraphHeading.HEADING1);
    b.appendParagraph('[참고] 이 문서는 시안 샘플입니다.');
    b.appendParagraph('개요').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    var p = b.appendParagraph('');
    p.appendText('굵은 글씨').setBold(true);
    p.appendText('와 ');
    p.appendText('기울임').setItalic(true);
    p.appendText('이 그대로 보입니다.');
    b.appendListItem('첫 번째 항목').setGlyphType(DocumentApp.GlyphType.BULLET);
    b.appendListItem('두 번째 항목').setGlyphType(DocumentApp.GlyphType.BULLET);
    var t = b.appendTable([['구분', '내용'], ['상태', '시안'], ['저장소', 'Google Drive']]);
    t.getRow(0).editAsText().setBold(true);
    DriveApp.getFileById(plan.getId()).moveTo(settings);
  }

  if (!ideas.getFilesByName('캐릭터 시트 샘플').hasNext()) {
    var ch = DocumentApp.create('캐릭터 시트 샘플');
    var cb = ch.getBody();
    cb.appendParagraph('캐릭터 시트 샘플').setHeading(DocumentApp.ParagraphHeading.HEADING1);
    cb.appendParagraph('연이').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    cb.appendParagraph('밝고 적극적이며, 시선으로 묻는 인물.');
    cb.appendParagraph('유하').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    cb.appendParagraph('절제된 마음, 서찰로 답하는 인물.');
    DriveApp.getFileById(ch.getId()).moveTo(ideas);
  }

  if (!ideas.getFilesByName('피드백 샘플').hasNext()) {
    var fb = DocumentApp.create('피드백 샘플');
    var fbb = fb.getBody();
    fbb.appendParagraph('피드백 샘플').setHeading(DocumentApp.ParagraphHeading.HEADING1);
    fbb.appendParagraph('확인 사항').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    fbb.appendListItem('확정과 미정을 구분했는가').setGlyphType(DocumentApp.GlyphType.BULLET);
    fbb.appendListItem('의도적 미정을 오류로 보지 않았는가').setGlyphType(DocumentApp.GlyphType.BULLET);
    DriveApp.getFileById(fb.getId()).moveTo(ideas);
  }

  if (!settings.getFilesByName('타임라인 샘플').hasNext()) {
    var ss = SpreadsheetApp.create('타임라인 샘플');
    var sh = ss.getSheets()[0];
    sh.setName('타임라인');
    sh.getRange(1, 1, 6, 4).setValues([
      ['플롯', '시기', '사건', '비고'],
      ['출생', '봄', '연이 출생', ''],
      ['출생', '여름', '문옥 출생', ''],
      ['출생', '가을', '소담 출생', ''],
      ['죽음', '봄', '유하 사고', '서찰'],
      ['죽음', '겨울', '빈자리', '']
    ]);
    var sh2 = ss.insertSheet('인물');
    sh2.getRange(1, 1, 4, 2).setValues([
      ['이름', '향기'],
      ['연이', '벚꽃'],
      ['유하', '서책방 우디'],
      ['유성', '편백']
    ]);
    DriveApp.getFileById(ss.getId()).moveTo(settings);
  }
}

function fileType_(file) {
  var mime = file.getMimeType();
  var name = file.getName();
  if (mime === MimeType.GOOGLE_DOCS) return 'doc';
  if (mime === MimeType.GOOGLE_SHEETS) return 'sheet';
  if (/\.md$/i.test(name)) return 'md';
  if (/\.txt$/i.test(name) || mime === MimeType.PLAIN_TEXT) return 'md';
  return null;
}

function getTree_(root, fresh) {
  var cache = CacheService.getScriptCache();
  if (!fresh) {
    var hit = cache.get(TREE_CACHE_KEY);
    if (hit) { try { return JSON.parse(hit); } catch (err) {} }
  }
  var tree = buildTree_(root, ROOT_NAME, 0, { count: 0 });
  try { cache.put(TREE_CACHE_KEY, JSON.stringify(tree), TREE_CACHE_SEC); } catch (err) {}
  return tree;
}

function buildTree_(folder, path, depth, state) {
  var node = { name: folder.getName(), type: 'folder', id: folder.getId(), path: path, children: [] };
  if (depth >= MAX_DEPTH) return node;
  var folders = folder.getFolders();
  var folderList = [];
  while (folders.hasNext()) folderList.push(folders.next());
  folderList.sort(function (a, b) { return a.getName().localeCompare(b.getName(), 'ko'); });
  folderList.forEach(function (f) {
    if (++state.count > MAX_NODES) return;
    node.children.push(buildTree_(f, path + '/' + f.getName(), depth + 1, state));
  });
  var files = folder.getFiles();
  var fileList = [];
  while (files.hasNext()) {
    var f = files.next();
    if (fileType_(f)) fileList.push(f);
  }
  fileList.sort(function (a, b) { return a.getName().localeCompare(b.getName(), 'ko'); });
  fileList.forEach(function (f) {
    if (++state.count > MAX_NODES) return;
    node.children.push({
      name: f.getName(), type: fileType_(f), id: f.getId(),
      path: path + '/' + f.getName(), url: f.getUrl(),
      modifiedTime: f.getLastUpdated().toISOString()
    });
  });
  return node;
}

/** id 파일이 루트 폴더 하위인지 부모 체인으로 검증하고 경로를 만듭니다. */
function resolveInRoot_(root, id) {
  if (!id) throw new Error('id가 필요합니다');
  var file = DriveApp.getFileById(id);
  var names = [file.getName()];
  var parents = file.getParents();
  var guard = 0;
  while (parents.hasNext() && guard++ < 20) {
    var parent = parents.next();
    if (parent.getId() === root.getId()) {
      names.unshift(ROOT_NAME);
      return { file: file, path: names.join('/') };
    }
    names.unshift(parent.getName());
    parents = parent.getParents();
  }
  throw new Error('작업실 루트 밖 파일은 읽을 수 없습니다');
}

function resolveFolderInRoot_(root, id) {
  if (!id) throw new Error('id가 필요합니다');
  if (id === root.getId()) return { folder: root, path: ROOT_NAME };
  var folder = DriveApp.getFolderById(id);
  var names = [folder.getName()];
  var parents = folder.getParents();
  var guard = 0;
  while (parents.hasNext() && guard++ < 20) {
    var parent = parents.next();
    if (parent.getId() === root.getId()) {
      names.unshift(ROOT_NAME);
      return { folder: folder, path: names.join('/') };
    }
    names.unshift(parent.getName());
    parents = parent.getParents();
  }
  throw new Error('작업실 루트 밖 폴더는 읽을 수 없습니다');
}

function collectFolderItems_(root, folder, path, items) {
  if (items.length >= 50) return;
  var folders = folder.getFolders();
  var folderList = [];
  while (folders.hasNext()) folderList.push(folders.next());
  folderList.sort(function (a, b) { return a.getName().localeCompare(b.getName(), 'ko'); });
  folderList.forEach(function (f) {
    collectFolderItems_(root, f, path + '/' + f.getName(), items);
  });
  var files = folder.getFiles();
  var fileList = [];
  while (files.hasNext()) {
    var f = files.next();
    if (fileType_(f)) fileList.push(f);
  }
  fileList.sort(function (a, b) { return a.getName().localeCompare(b.getName(), 'ko'); });
  fileList.forEach(function (f) {
    if (items.length >= 50) return;
    if (fileType_(f) === 'sheet') {
      var sh = readSheet_(root, f.getId());
      items.push({ title: sh.title, path: sh.path, url: sh.url, type: 'sheet', sheets: sh.sheets });
    } else {
      var d = readDoc_(root, f.getId());
      items.push({ title: d.title, path: d.path, url: d.url, type: fileType_(f), markdown: d.markdown });
    }
  });
}

function readFolder_(root, id) {
  var r = resolveFolderInRoot_(root, id);
  var items = [];
  collectFolderItems_(root, r.folder, r.path, items);
  return { title: r.folder.getName(), path: r.path, url: r.folder.getUrl(), items: items };
}

function readDoc_(root, id) {
  var r = resolveInRoot_(root, id);
  var file = r.file;
  var type = fileType_(file);
  var markdown;
  if (type === 'doc') {
    markdown = docToMarkdown_(DocumentApp.openById(id).getBody());
  } else if (type === 'md') {
    markdown = file.getBlob().getDataAsString('UTF-8');
  } else {
    throw new Error('문서 파일이 아닙니다');
  }
  return { title: file.getName(), path: r.path, url: file.getUrl(), markdown: markdown };
}

function readSheet_(root, id) {
  var r = resolveInRoot_(root, id);
  if (fileType_(r.file) !== 'sheet') throw new Error('시트 파일이 아닙니다');
  var ss = SpreadsheetApp.openById(id);
  var sheets = ss.getSheets().map(function (sh) {
    var range = sh.getDataRange();
    var values = range.getDisplayValues();
    return { name: sh.getName(), rows: values };
  });
  return { title: r.file.getName(), path: r.path, url: r.file.getUrl(), sheets: sheets };
}

function textRunsToMarkdown_(element) {
  var text = element.editAsText();
  var s = text.getText();
  if (!s) return '';
  var indices = text.getTextAttributeIndices();
  var out = '';
  for (var i = 0; i < indices.length; i++) {
    var start = indices[i];
    var end = (i + 1 < indices.length) ? indices[i + 1] : s.length;
    var part = s.substring(start, end);
    if (!part) continue;
    var bold = text.isBold(start);
    var italic = text.isItalic(start);
    var link = null;
    try { link = text.getLinkUrl(start); } catch (err) { link = null; }
    if (bold && italic) part = '***' + part + '***';
    else if (bold) part = '**' + part + '**';
    else if (italic) part = '*' + part + '*';
    if (link) part = '[' + part + '](' + link + ')';
    out += part;
  }
  return out;
}

function docToMarkdown_(body) {
  var lines = [];
  var n = body.getNumChildren();
  for (var i = 0; i < n; i++) {
    var child = body.getChild(i);
    var type = child.getType();
    if (type === DocumentApp.ElementType.PARAGRAPH) {
      var p = child.asParagraph();
      var md = textRunsToMarkdown_(p);
      var heading = p.getHeading();
      if (heading === DocumentApp.ParagraphHeading.HEADING1) lines.push('# ' + md);
      else if (heading === DocumentApp.ParagraphHeading.HEADING2) lines.push('## ' + md);
      else if (heading === DocumentApp.ParagraphHeading.HEADING3) lines.push('### ' + md);
      else if (/^\s*(\[참고\]|\[!(info|note|tip)\])/.test(md)) lines.push('> ' + md);
      else lines.push(md);
      lines.push('');
    } else if (type === DocumentApp.ElementType.LIST_ITEM) {
      var li = child.asListItem();
      var glyph = li.getGlyphType();
      var ordered = glyph === DocumentApp.GlyphType.NUMBER ||
        glyph === DocumentApp.GlyphType.LATIN_UPPER ||
        glyph === DocumentApp.GlyphType.LATIN_LOWER;
      lines.push((ordered ? '1. ' : '- ') + textRunsToMarkdown_(li));
    } else if (type === DocumentApp.ElementType.TABLE) {
      var table = child.asTable();
      var rows = table.getNumRows();
      // 1칸 표는 콜아웃으로 취급
      if (rows === 1 && table.getRow(0).getNumCells() === 1) {
        var cellLines = table.getRow(0).getCell(0).getText().split('\n');
        cellLines.forEach(function (cl, ci) {
          lines.push(ci === 0 ? '> [!info] ' + cl : '> ' + cl);
        });
        lines.push('');
        continue;
      }
      for (var rIdx = 0; rIdx < rows; rIdx++) {
        var row = table.getRow(rIdx);
        var cells = [];
        for (var cIdx = 0; cIdx < row.getNumCells(); cIdx++) {
          cells.push(row.getCell(cIdx).getText().replace(/\n/g, ' ').replace(/\|/g, '\\|'));
        }
        lines.push('| ' + cells.join(' | ') + ' |');
        if (rIdx === 0) lines.push('|' + cells.map(function () { return '---'; }).join('|') + '|');
      }
      lines.push('');
    } else if (type === DocumentApp.ElementType.HORIZONTAL_RULE) {
      lines.push('---');
      lines.push('');
    }
  }
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
