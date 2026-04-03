// const detailsUrl =
"https://restcountries.com/v3.1/all?fields=name,flags,region,population,capital,subregion,cca3";
import React, { useEffect, useState } from "react";


const Main = () => {

  return (
    <>
    <section className="bg-[#FAFAFA] px-4.5 lg:px-20">
    <div className=" py-6 px-4 flex flex-col gap-8 lg:flex-row lg:gap-150">
        <div className="w-80 h-12 flex items-center bg-white rounded-[5px] shadow-[0px_2px_9px_0px_rgba(0,0,0,0.05)] gap-6.5 pl-8">
          <img src="images/search.svg" alt="" />
          <form>
            <input
              className="justify-start text-stone-300 text-xs font-normal font-['Nunito_Sans'] leading-5"
              type="text"
              placeholder="Search for a country…"
            />
          </form>
        </div>
        <form>
          <select
            className="w-48 h-12 bg-white rounded-[5px] shadow-[0px_2px_9px_0px_rgba(0,0,0,0.05)]"
            name=""
            id=""
          >
            <option value="all">All region</option>
            <option value="africa">Africa</option>
            <option value="americas">America</option>
            <option value="asia">Asia</option>
            <option value="europe">Europe</option>
            <option value="oceania">Oceania</option>
          </select>
        </form>
      </div>
      <Card />
    </section>
    
    </>
  );
};

export default Main;

async function getCountries() {
    try {
       const res = await fetch(  "https://restcountries.com/v3.1/all?fields=name,flags,region,population,capital,subregion,cca3") 
       if(!res.ok){
        throw new Error("something went wrong")
       }
       const data = await res.json()
       console.log(data);
       return data
       
    } catch (error) {
        console.log(error);
        
    }
    
}
getCountries()

function Card() {
    return (
<div className="w-64 h-80 bg-white rounded-[5px] shadow-[0px_0px_7px_2px_rgba(0,0,0,0.03)] flex flex-col gap-6  mt-8 mx-9.5">
        <img src="images/flag.svg" alt="" />
        <div className='ml-6'>
          <h2 className="justify-start text-neutral-900 text-lg font-extrabold font-['Nunito_Sans'] leading-6 mb-4.5">
            Germany
          </h2>
          <p className="text-neutral-900 text-sm font-semibold font-['Nunito_Sans'] leading-4">
            Population:{" "}
            <span className="text-neutral-900 text-sm font-light font-['Nunito_Sans'] leading-4">
              81,770,900
            </span>
          </p>
          <p className="text-neutral-900 text-sm font-semibold font-['Nunito_Sans'] leading-4 mt-2 mb-2">
            Region:{" "}
            <span className="text-neutral-900 text-sm font-light font-['Nunito_Sans'] leading-4">
              Europe
            </span>
          </p>
          <p className="text-neutral-900 text-sm font-semibold font-['Nunito_Sans'] leading-4">
            Capital:{" "}
            <span className="text-neutral-900 text-sm font-light font-['Nunito_Sans'] leading-4">
              Berlin
            </span>
          </p>
        </div>
      </div>
    )
    
}

function allCountries() {
    const [coontries, setCountries] = useState([])

    useEffect(() => {
const loadData = async () => {

    const data = await getCountries()
    setCountries(data)
}
loadData()
    })
     
}