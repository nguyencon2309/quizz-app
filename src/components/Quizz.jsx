import React, { useEffect, useState } from 'react';
import Result from './Result';
const quizzData = [
  {
    question: "Biến nào sau đây là hợp lệ trong JavaScript?",
    options: ["1variable", "_variable", "var-name", "var name"],
    answer: "_variable",
  },
  {
    question:
      "Trong JavaScript, kiểu dữ liệu nào sau đây là kiểu dữ liệu nguyên thủy (primitive)?",
    options: ["object", "array", "string", "function"],
    answer: "string",
  },
  {
    question:
      "Thuật toán sắp xếp nào sau đây có độ phức tạp trung bình là O(n log n)?",
    options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Linear Sort"],
    answer: "Merge Sort",
  },
  {
    question: "Kết quả của `typeof null` trong JavaScript là gì?",
    options: ["'null'", "'undefined'", "'object'", "'number'"],
    answer: "'object'",
  },
  {
    question: "Bộ nhớ Stack dùng để làm gì?",
    options: [
      "Lưu trữ dữ liệu dạng hàng đợi",
      "Lưu trữ các lời gọi hàm (function calls)",
      "Lưu ảnh",
      "Lưu video",
    ],
    answer: "Lưu trữ các lời gọi hàm (function calls)",
  },
  {
    question: "Toán tử nào so sánh nghiêm ngặt giá trị và kiểu dữ liệu?",
    options: ["==", "===", "!=", "="],
    answer: "===",
  },
  {
    question: "JSON là viết tắt của gì?",
    options: [
      "Java Syntax Object Notation",
      "JavaScript Object Notation",
      "JavaScript Online Network",
      "Java Server Object Notation",
    ],
    answer: "JavaScript Object Notation",
  },
  {
    question:
      "Cấu trúc dữ liệu nào hoạt động theo nguyên tắc FIFO (First In First Out)?",
    options: ["Stack", "Queue", "Array", "Linked List"],
    answer: "Queue",
  },
  {
    question: "Câu lệnh nào in ra nội dung trong console trình duyệt?",
    options: ["print()", "console.log()", "echo()", "show()"],
    answer: "console.log()",
  },
  {
    question: "Khi bạn viết `let x;` trong JavaScript, giá trị ban đầu của x là gì?",
    options: ["null", "currentQuestion", "undefined", "false"],
    answer: "undefined",
  },
  {
    question: "HTML là gì?",
    options: [
      "Ngôn ngữ lập trình để xử lý logic",
      "Ngôn ngữ đánh dấu để tạo cấu trúc website",
      "Framework của JavaScript",
      "Trình duyệt web",
    ],
    answer: "Ngôn ngữ đánh dấu để tạo cấu trúc website",
  },
  {
    question: "Trong thuật toán, Big O dùng để đo gì?",
    options: [
      "Tốc độ mạng",
      "Thời gian load ảnh",
      "Độ phức tạp của thuật toán",
      "Dung lượng RAM máy tính",
    ],
    answer: "Độ phức tạp của thuật toán",
  },
];
function Quizz() {
    const [optionSelected,setOptionSelected] = useState('');//giá trị ban đầu của state , và callback cập nhật giá trị của state
    //detrusturing : phân rả mảng
    //react hậu trường còn xử lí nhiều logic

    const [answerUser,setAnswerUser] = useState(Array.from({length:quizzData.length}));//lưu đáp án đã chọn

    const [currentQuestion,setCurrentQuestion] = useState(0);
    const [isQuizzEnded,setIsQuizzEnded] = useState(false);
    const [score,setScore] = useState(0);
    const hanldeSelectedOption = (option,index) => {
        
        setOptionSelected(option);
        const newAnswerUser = [...answerUser];//spreadOperator
        newAnswerUser[currentQuestion] = index;
        setAnswerUser(newAnswerUser);
        if(option === quizzData[currentQuestion].answer) setScore(prev=>prev+1);
        

    }
    console.log(optionSelected);
    const goNext = () => {
        
        if(currentQuestion === quizzData.length -1){
            setIsQuizzEnded(true);
        }
        else{
            setCurrentQuestion(prev=>prev+1);
        }
        
        /*
        không được 
        setCurrentQuestion(answerUser+1);
        vì khi deploy, mạng có thể bị lag, khiến logic hoạt động không đúng
        có thể bị StaleState
         */
        // const answer = Number(answerUser[currentQuestion+1]);
        // const passOptionSelected = quizzData[currentQuestion+1].options[answer];
        // if(answer !== undefined){
        //     setOptionSelected(passOptionSelected);
        // }
        // else{
        //     setOptionSelected("");
        // }
        /**
         * vì hết hàm currentQuestion mới thay đổi nên muốn theo dõi phải dùng useEffect
         */

    }
    const goBack = () => {
        
        
        setCurrentQuestion(prev=> prev-1);
        
        
        
    }
    
    const restartQuizz = () => {
        setAnswerUser(Array.from({length:quizzData.length}));
        setCurrentQuestion(0);
        setIsQuizzEnded(false);
        setOptionSelected("");
        setScore(0);
    }
    const rewatchQuizz = () => {
      setCurrentQuestion(0);
      setIsQuizzEnded(false);
    }
    useEffect(()=>{
        const answer = Number(answerUser[currentQuestion]);
        const passOptionSelected = quizzData[currentQuestion].options[answer];
        if(answer !== undefined){
            setOptionSelected(passOptionSelected);
        }
        else{
            setOptionSelected("");
        }
    },[currentQuestion])
    
    // useEffect(()=>{
    //     if(optionSelected === quizzData[currentQuestion].answer){
    //         setScore(prev=>prev+1);
    //     }
    // },[optionSelected])

    if(isQuizzEnded) return <Result 
            score={score} 
            totalQuestionNum={quizzData.length}
            restart={restartQuizz}
            rewatch={rewatchQuizz}
            />;

  return (
    <>
        <h2>Câu {currentQuestion+1}</h2>
        <p className='question'>
            {quizzData[currentQuestion].question}
        </p>
        {quizzData[currentQuestion].options.map((option,index)=>(
            
                <button 
                    className={`option ${optionSelected === option? "selected":""}`}
                    disabled={!!optionSelected && option!==optionSelected}
                    key={option} 
                    onClick={()=>hanldeSelectedOption(option,index)}>
                        {option}
                </button>
        ))}
        {
            //kiem tra dap an dung
            optionSelected ? (optionSelected === quizzData[currentQuestion].answer ?
            <p className='correct-answer'>Câu trả lời của bạn chính xác !</p>
            :
            <p className='incorrect-answer'>Câu trả lời của bạn chưa chính xác !</p>):("")
        }
        <div className='nav-buttons'>
            <button 
                onClick={goBack}
                disabled={currentQuestion===0 }
                >Quay Lại</button>
            {
                currentQuestion === quizzData.length - 1 ? 
                (
                    <button 
                onClick={goNext}
                disabled={!optionSelected}
                >Hoàn Thành Bài Test</button>
                )
                :
                (
                    <button 
                onClick={goNext}
                disabled={!optionSelected}
                >Kế Tiếp</button>
                )
                
                
            }
        </div>
    </>
  )
}

export default Quizz