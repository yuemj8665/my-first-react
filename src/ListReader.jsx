function ListReader() {

    // 변수선언
    const names = ['MJ', 'React', 'Vite', 'Gemini'];

    // map()을 사용하여 각 배열의 항목을 li 태그로 변환하기
    const nameList = names.map((name, index) => (
            <li key={index}>{name}</li>
        )
    );
    return (
        <div>
            <h2>이름 목록</h2>
            <ul>
                {/* 이름 리스트가 담긴 nameList를 호출 */}
                {nameList}
            </ul>
        </div>
    );
}

export default ListReader;