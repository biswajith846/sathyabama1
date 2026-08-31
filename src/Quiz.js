import { useState } from 'react';

function Quiz() {
    const [selected, setSelected] = useState('');
    const [result, setResult] = useState('');

    const checkAnswer = () => {
        if (selected === 'product') {
            setResult('Correct!');
        } else {
            setResult('Wrong! Try again.');
        }
    };

    return (
        <div>
            <h3>WHICH BATCH ARE YOU?</h3>

            <label>
                <input
                    type="radio"
                    value="service"
                    checked={selected === 'service'}
                    onChange={(e) => setSelected(e.target.value)}
                />
                Service
            </label>

            <br />

            <label>
                <input
                    type="radio"
                    value="product"
                    checked={selected === 'product'}
                    onChange={(e) => setSelected(e.target.value)}
                />
                Product
            </label>

            <br />
            <br />

            <button onClick={checkAnswer}>
                Check Answer
            </button>

            <h3>{result}</h3>
        </div>
    );
}

export default Quiz;

