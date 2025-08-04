// Hello 라는 새로운 컴포넌트를 만들 것이다.
function Hello(props) {
    return (
        /* 새로운 컴포넌트 */
        /* 중괄호를 사용해 전송받은 name을 표시한다.*/
        <p>안녕하다. 새로운 컴포넌트다 hello. {props.name}</p>

    );
}

export default Hello;