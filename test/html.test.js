// SYNTAX TEST "source.js" "html tagged template literal"

const x = html`<b>hi</b>`;
//        ^^^^  entity.name.function.tagged-template
//            ^  - entity.name.function.tagged-template
//             ^^^^^^^^^  meta.embedded.block.html
//              ^  entity.name.tag.html

const y = html`<b>${foo}</b>`;
//                ^^  punctuation.definition.template-expression.begin.js
//                  ^^^  variable.other.readwrite.js
//                     ^  punctuation.definition.template-expression.end.js
