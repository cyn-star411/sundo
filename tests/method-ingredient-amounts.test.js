const assert=require('assert'),fs=require('fs'),vm=require('vm');
const source=fs.readFileSync('sundo-component.js','utf8');const c={React:{createElement:(type,props,...children)=>({type,props,children})},DCLogic:class{setState(p){this.state={...(this.state||{}),...p}}},setTimeout,clearTimeout};vm.createContext(c);vm.runInContext(source+';globalThis.App=Component;',c);
const app=new c.App(), recipe=app.recipes['Miso-Date Banana Buckwheat Protein Jars'];
const guide=app.methodIngredientsFor(recipe);assert.ok(guide.includes('Buckwheat groats, dry'));assert.ok(/\d+ g Buckwheat groats, dry/.test(guide));assert.ok(guide.includes('Vanilla protein powder'));
const before=app.weeklyRecipeTotals(recipe).totalIngredients['Buckwheat groats, dry'];app.updatePerson('partner',{weight:90});const after=app.weeklyRecipeTotals(recipe).totalIngredients['Buckwheat groats, dry'];assert.ok(after>before,'changing Gabriel profile must increase the active breakfast batch');
app.setState({currentRecipe:'Miso-Date Banana Buckwheat Protein Jars'});assert.ok(JSON.stringify(app.methodPanel()).includes('INGREDIENT AMOUNTS FOR THIS BATCH'));
console.log('active buckwheat method amounts stay profile-driven and metric');
