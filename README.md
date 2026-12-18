# generate_dom_id

[![npm version](https://img.shields.io/npm/v/generate_dom_id.svg)](https://www.npmjs.com/package/generate_dom_id) [![Build](https://github.com/dm-kamaev/generate_dom_id/actions/workflows/github-actions.yml/badge.svg)](https://github.com/dm-kamaev/generate_dom_id/actions) ![Coverage](https://github.com/dm-kamaev/generate_dom_id/blob/master/badges/coverage.svg) [![Context7](https://img.shields.io/badge/Docs-Context7-0b2540)](https://context7.com/dm-kamaev/generate_dom_id)

This module facilitates generate ids for dom elements

## Getting Started

### Installing

```
 npm install generate_dom_id@latest -S
```

## Examples

`baseId` must be a valid HTML id (no spaces or quotes). `getSub()` needs at least one `inc()` (or string use) first: it nests under the last generated id.

```javascript
  const GenerateDomId = require('../generate_dom_id');

  var gen = new GenerateDomId('main');

  gen.inc();
  // <input id=main_1_1 type="text" /><label for="main_1_1"></label>
  // <input id=main_1_2 type="text" /><label for="main_1_2">
  console.log(blockA(gen.getSub()));

  gen.inc();
  // <div id=main_2_1>
  //  <p id=main_2_2>Hello world</p>
  // </div>
  console.log(blockB(gen.getSub()));

  gen.inc();
  // main_3_1
  console.log(blockC(gen.getSub()));

  function blockA(gen) {
    var html = '';
    for (var i = 0; i < 100; i++) {
      var id = gen.inc();
      html +=
        '<input id='+id+' type="text" />'+
        '<label for="'+id+'"></label>';
    }
    return html;
  }


  function blockB(gen) {
    var html =
    `<div id=${gen}>
      <p id=${gen}>Hello world</p>
     </div>`;
    return html;
  }


  function blockC(gen) {
    var id = gen.inc();
    var html =
    `<div>
        <button id=${id}>Remove</button>
     </div>`;
    return id;
  }
```


## Running the tests

```
 npm run test
```

