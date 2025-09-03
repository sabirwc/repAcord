import React, { useState } from 'react'
import data from './data'

export default function Acordion() {

    const [faqdata, setfaqData] = useState(data);
    const [currentIndex, setCurrentIndex] = useState(0);
    const questionAnswer = (currentIndex) => {
        setCurrentIndex(currentIndex)
    }



  return (
    <>
   <div class="main">
    {
        faqdata.map((value, index) => {
            return ( 
                <div class="question-answer">
            <div onClick={ () => questionAnswer(index) } class="question1 question" id="question1">
                {value.question}<span>{currentIndex == index? '-' : '+'}</span>
            </div>
            <div id="Answer1" class={currentIndex == index? 'answer' : 'answer d-none'}>
                {value.answer}
            </div>
        </div>
            )


            
        })
    }
        
    </div>
            
    </>
  )
}
