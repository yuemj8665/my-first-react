/**
 * 입력창에 할 일 입력 가능
 * 추가 버튼을 통해 입력된 할 일이 목록에 추가
 * 추가 된 일들을 리스트 형태로 나오게함
 */
import {useState} from 'react';

function TodoList() {
    // 할일 목록(task)와 새로 할 일의 입력값을 관리하는 두개의 state를 만든다.
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState('');

    // 입력 창이 바뀔 때마다 inputValue state를 업데이트 하는 함수
    const handlerInputValue = (event) => {
        setInputValue(event.target.value);
    };

    // 추가 버튼을 눌렀을 때 태스크 추가하는 함수
    const handlerAddTask = () => {
        // 입력값이 빈값인지 확인한다.
        if (inputValue.trim() !== '') {
            // 기존 task 배열에 새로 할 일을 추가한 새 배열을 만든다.
            setTasks([...tasks, inputValue]);
        }
        // 빈값으로 초기화한다.
        setInputValue('');
    };

    // 엔터를 쳤을 때 추가하는 폼을 생성
    const handlerFormSubmit = (event) => {
        // 아래 코드가 핵심. 엔터를 쳤을때 페이지가 새로고침 되는 현상을 막아준다.
        event.preventDefault();
        if (inputValue.trim() !== '') {
            setTasks([...tasks, inputValue]);
            setInputValue('');
        }
    };

    const handlerDeleteTask = (indexToDelete) => {
        // filter() 메소드를 사용하여 삭제할 항목을 제외한 새로운 배열을 만든다.
        // 기존 배열을 직접 수정하는 것이 아닌 삭제 후 새로운 배열을 만들어야한다.
        const newTasks = tasks.filter((_, index) => index !== indexToDelete);
        // 삭제 후 새로운 배열을 만들기
        setTasks(newTasks);
    };

    return (
        <div>
            <h2>투두리스트</h2>
            <form onSubmit={handlerFormSubmit}>
                <input
                    type='text'
                    value={inputValue}
                    onChange={handlerInputValue}
                    placeholder="값입력하십쇼"
                />
                <button type="submit">추가</button>
            </form>
                <ul>
                    {tasks.map((task, index) => (
                        <li key={index}>{task}
                            <button onClick={() => handlerDeleteTask(index)}>삭제</button>
                        </li>
                    ))}
                </ul>

        </div>
    );
}
export default TodoList
