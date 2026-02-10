import React from 'react'

const Result = ({score,totalQuestionNum,restart,rewatch}) =>{
  return (
    <div>
        <h2>Kết Quả</h2>
        <p className='result'>Bạn trả lời đúng {score} / {totalQuestionNum} câu </p>
        <div className='resultButtonsContainer'>
            <button className='result-button'
                onClick={rewatch}
            >
                Xem Lại
            </button>
            <button className='result-button' onClick={restart}>
                Làm Lại
            </button>
        </div>
    </div>
  )
}

export default Result