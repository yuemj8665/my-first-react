// 이 파일에서 사용 할 CSS 파일을 불러온다
// import를 하면 스타일을 적용할 수 있다.
import "./App.css";
import Hello from "./Hello.jsx";
import Inputform from "./inputForm.jsx";
import ToggleButton from "./ToggleButton.jsx";
import ListReader from "./ListReader.jsx";
import TodoList from "./TodoList.jsx";
// react 의 상태를 사용하기 위한 userState를 선언한다.
import { useState } from 'react';
import InputForm from "./inputForm.jsx";

// 'App' 라고 컴포넌트를 정의한다
function App() {
    // 변수를 선언한다.
    const myName = "프론트 엔드 개발";
    const myCurse = "React";

    // [state 변수, state를 변경할 함수] = uesState(초기값)
    // count라는 상태 변수를 만들고 초기 값을 0으로 맞춘다
    const [count, setCount] = useState(0);

    // 버튼 클릭 시 실행될 함수 입니다.
    // setCount 함수를 사용해 count값을 1을 증가시킨다.
    const handlerButtonClick = () => {
        setCount(count + 1);
    };

    // 이 컴포넌트가 화면에 보여줄 내용을 반환한다(return)
    return (
        /* React Fragment라고 부른다. 여러 JSX요소를 감쌀 때 별도의 HTML태그를 추가하지 않기 위해 사용한다.*/
        <>
            {/* HTML 문법이지만 JSX 문법이다. */}
            <h1>반갑다.</h1>
            <Hello name="MJ"/>
            {/* 중괄호를 사용하면 JavaScript 변수나 표현식을 HTML 안에 넣을 수 있다.*/}
            <p>내 이름은 {myName}이며, 가르치는 과목은 {myCurse}이다. </p>
            <p>인텔리제이를 사용할 것이다.</p>

            <hr/>
            <p>버튼을 눌러보세요 : {count}번</p>
            <button onClick={handlerButtonClick}>클릭</button>

            <h2>Inputform</h2>
            <Inputform/>

            <hr/>
            <h2>ToggleButton</h2>
            <ToggleButton/>

            <hr/>
            <h2>ListReader</h2>
            <ListReader/>

            <hr/>
            <h2>TodoList</h2>
            <TodoList/>
        </>
    );
}
/* 이 컴포넌트를 다른 파일에서 불러와 사용할 수 있도록 내보내는 export 코드다.
*  App 컴포넌트가 가장 첫 페이지가 될 것이다.*/
export default App;