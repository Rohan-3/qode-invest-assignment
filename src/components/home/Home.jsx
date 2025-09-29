import React from 'react';
import PostCard from '../PostCard';
import GeneralCards from '../GeneralCards';
import newtab from "../../assets/newtab.svg"

const genralCardData = [
{
    title:"Get started",
    image:newtab,
    text:"We are increasing the duration of our Fixed Income"
},
{
    title:"Community",
    image:newtab,
    text:"Unlock the post by trail. Craftsman"
},{
    title:"Visit website",
    image:newtab,
    text:"Yet again, India's Current Account Deficit"
}
]
const postData = [
  {
    key: 1,
    date: "Apr 18, 2024",
    title: "CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund",
    text: "We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to further increase the duration of the Gilt funds we hold. Read more for details. We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions.",
    footerText: "Read full post"
  },
  {
    key: 2,
    date: "Apr 05, 2024",
    title: "Craftsman Automation: Poised for Growth Amid Temporary Headwinds",
    text: "Unlock the post by trail. Craftsman Automation excels in making precise parts for cars and machines. Amidst temporary headwinds, looks resilient with a focus on growth and innovation. We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions.",
    footerText:"Read full post"
  },
  {
    key: 3,
    date: "Apr 03, 2024",
    title: "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
    text: "Unlock the post by trail. Craftsman Focused portfolio, gently outperforming the Nifty's 29%. It's been a bit of a rollercoaster, especially these last few months, but that's part of the equity investing. We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions.",
    footerText:"Read full post"
  },
  {
    key: 4,
    date: "Mar 27, 2024",
    title: "A Small CAD for India, Yet Again",
    text: "Yet again, India's Current Account Deficit is a mere 10 bn in the quarter (Dec 2023), less than levels more than a decade back, and less than 2017-18 too. Why net of gold? It's not really a current account import. We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions.",
    footerText:"Read full post"
  },
];

const Home = () => {
  return (
    <div className="p-10 max-md:p-6 max-sm:p-0">

    <h1 className='text-2xl font-bold mb-6'>Home</h1>
      <GeneralCards data={genralCardData}/>  
      <PostCard posts={postData} />
    </div>
  )
}

export default Home;
