import { useState } from 'react';

// inputForm이라는 새로운 컴포넌트를 만든다
function InputForm() {
    // useState 저장할 변수
    const [inputValue, setInputValue] = useState('');

    // 입력창에 변화가 생길때마다 호출 될 함수
    const handlerInputChange = (event) => {
        setInputValue(event.target.value);
    };

    // const test = (event) => {
    //     console.log(event);
    //     console.log("입력된 값", event.target.value);
    //     setInputValue(event.target.value);
    // };
    return (
        <div>
            <h2>InputForm 컴포넌트</h2>
            {/* value와 onChange 속성으로 state를 제어한다*/}
            <input
                type="text"
                value={inputValue}
                onChange={handlerInputChange}
                placeholder="여기 입력하세요."
            />
            <p>입력된 값 : {inputValue}</p>
        </div>
    );
}
export default InputForm;