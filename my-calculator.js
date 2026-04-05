        let keyOutput = document.querySelector('#output');
        let keyInput = document.querySelector('#display-input');
        let isCalculate = false;
        const OPERATOR_KEY = [' + ', ' - ', ' * ', ' / ']


        function key(x) {

            let lastChar = keyInput.value.trim().slice(-1);
            let inputIsOperator = OPERATOR_KEY.includes(x);
            let lastIsOperator = ['+', '-', '*', '/'].includes(lastChar);

            if (isCalculate) {
                if (OPERATOR_KEY.includes(x)) {
                    keyInput.value = keyOutput.value;
                } else if (!isNaN(x)) {
                    keyInput.value ='';
                    
                }
                isCalculate = false
            }

            if(inputIsOperator && lastIsOperator){
                removeKey();
            }
               
            keyInput.value += x;
            
        }

        function clearDisplay(){
            keyInput.value = '';
            keyOutput.value = '';
        }

        function calculate() {
            keyOutput.value = eval(keyInput.value);
            isCalculate = true;  
        }

        function removeKey() {
            let currentVal = keyInput.value;

            if (currentVal.endsWith(' ')) {
                keyInput.value = currentVal.slice(0, -3);
            } else keyInput.value = currentVal.slice(0, -1);
        }

        document.addEventListener('keydown', handleKeyboardInput);

        function handleKeyboardInput(event) {
            const k = event.key;

            if ((k >= '0' && k <= '9') || k == '.') {
                key(k);
            }

            if (k === '+' || k === '-' || k === '*' || k === '/') {
                key(` ${k} `);
            }


            if (k === 'Enter' || k === '=') {
                calculate()
            }

            if (k === 'Backspace') {
                removeKey();
            }

            if (k12 === 'Escape') {
                clearDisplay()
            }
        }
