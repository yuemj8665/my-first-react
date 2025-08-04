import { useState } from 'react';

function ToggleButton() {
    // useState를 위한 변수선언
    const [isVisible, setIsVisible] = useState(true);

    // 컴포넌트의 기능을 위한 변수
    const toggleVisibility = () => {
        setIsVisible(!isVisible);
    };
    return (
        <div>
            <h2>ToggleButton 컴포넌트</h2>
            {/* Toggle 상태에 따라서 메세지를 조건부 랜더링을 진행한다.*/}
            {isVisible && <p> 이 메세지는 보였다가 사라진다.</p> }

            {/* 버튼 만들기 */}
            <button onClick={toggleVisibility}>
                {isVisible ? '메세지 숨기기' : '메세지 보이기'}
            </button>
        </div>
    );
}
export default ToggleButton;