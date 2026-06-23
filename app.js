"use strict";
(function(){
  const display = document.getElementById('display');
  const keys = document.querySelector('.keys');

  let current = '0';
  let previous = null;
  let operator = null;
  let waitingForNew = false;
  const subdisplay = document.getElementById('subdisplay');

  const opSymbol = {
    add: '+',
    subtract: '−',
    multiply: '×',
    divide: '÷'
  };

  function updateDisplay(){
    display.textContent = String(current).replace('.', ',');
    // if operator present show in subdisplay
    if (operator && previous != null){
      subdisplay.textContent = `${previous} ${opSymbol[operator] || ''}`;
      subdisplay.classList.add('show');
    } else {
      subdisplay.textContent = '';
      subdisplay.classList.remove('show');
    }
  }

  function _validateNumber(value, name){
    if (typeof value !== 'number') throw new TypeError(`${name} debe ser un número`);
  }

  function add(a,b){ _validateNumber(a,'a');_validateNumber(b,'b'); return a+b }
  function subtract(a,b){ _validateNumber(a,'a');_validateNumber(b,'b'); return a-b }
  function multiply(a,b){ _validateNumber(a,'a');_validateNumber(b,'b'); return a*b }
  function divide(a,b){ _validateNumber(a,'a');_validateNumber(b,'b'); if (b===0) throw new RangeError('el divisor (b) no debe ser 0'); return a/b }

  function calculate(){
    if (operator == null || previous == null) return;
    const a = Number(previous);
    const b = Number(current);
    let result;
    try{
      switch(operator){
        case 'add': result = add(a,b); break;
        case 'subtract': result = subtract(a,b); break;
        case 'multiply': result = multiply(a,b); break;
        case 'divide': result = divide(a,b); break;
        default: return;
      }
    }catch(err){
      alert(err.name + ': ' + err.message);
      clearAll();
      updateDisplay();
      return;
    }
    current = String(result);
    operator = null;
    previous = null;
  }

  function clearAll(){ current = '0'; previous = null; operator = null; waitingForNew = false }

  keys.addEventListener('click', (e)=>{
    const t = e.target;
    if (!t.matches('button')) return;
    if (t.classList.contains('num')){
      const val = t.dataset.value.replace(',','.');
      if (waitingForNew){ current = val === '.' ? '0.' : val; waitingForNew = false }
      else{
        if (current === '0' && val !== '.') current = val;
        else current = current + (val === '.' ? '.' : val);
      }
      updateDisplay();
      return;
    }

    const action = t.dataset.action;
    if (action === 'clear'){
      clearAll(); updateDisplay(); return;
    }
    if (action === 'negate'){
      if (current === '0') return;
      current = String(Number(current) * -1); updateDisplay(); return;
    }
    if (action === 'percent'){
      current = String(Number(current) / 100); updateDisplay(); return;
    }

    if (action === 'equals'){
      calculate(); updateDisplay(); waitingForNew = true; return;
    }

    // operators
    if (['add','subtract','multiply','divide'].includes(action)){
      // highlight operator button
      document.querySelectorAll('.btn.op').forEach(b=>b.classList.remove('active'));
      t.classList.add('active');
      t.classList.add('pulse');
      setTimeout(()=> t.classList.remove('pulse'), 420);

      if (operator && !waitingForNew){
        calculate();
      }
      previous = current;
      operator = action;
      waitingForNew = true;
      updateDisplay();
    }
  });

  updateDisplay();
})();
