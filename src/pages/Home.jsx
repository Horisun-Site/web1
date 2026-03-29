import React, { useState } from 'react'
import "../App.css"
import manwalking from "../assets/manwalking.png"
import dogeating from "../assets/dogeating.png"
import haircut from "../assets/haircut.png"
import stethoscope from "../assets/stethoscope.png"
import customer from "../assets/customer.png"
import emergency from "../assets/emergency.png"
import volunteer from "../assets/volunteer.png"
import minus from "../assets/minus.png"
import plus from "../assets/plus.png"
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const Home = () => {

  const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1
  }
};
  
  const [choice0,setChoice0] = useState(false)
  const [choice1,setChoice1] = useState(false)
  const [choice2,setChoice2] = useState(false)
  const [choice3,setChoice3] = useState(false)

  return (
    <div>
      {/* hero */}
      <div className='hero'>
        <h1>
          Highest Quality Care For Pets <br />You'll Love
        </h1>

        <button>
          LEARN MORE
        </button>
      </div>

      {/* section 1 */}
      <div className='sec1'>
        <div className='sec1div1'>
          <div className='sec1div1dot'>
            <img className='icon1'src={manwalking} alt=""/>

          </div>
          <div className='sec1div1text'>
            <h2>Dog Walking</h2>
            <p>
              Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right.
            </p>
          </div>

        </div>

        <div className='sec1div2'>
          <div className='sec1div1dot1'>
            <img className='icon1'src={dogeating} alt=""/>

          </div>
          <div className='sec1div1text1'>
            <h2>Pet Daycare</h2>
            <p>
              Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right.
            </p>
          </div>

        </div>

        <div className='sec1div3'>
          <div className='sec1div1dot1'>
            <img className='icon1'src={haircut} alt=""/>

          </div>
          <div className='sec1div1text1'>
            <h2>Pet Grooming</h2>
            <p>
              Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right.
            </p>
          </div>

        </div>
      </div>
      {/* section 2 */}
      <div className= 'sec2'>
        <div className= 'sec2div1'>
          <img src="https://preview.colorlib.com/theme/petsitting/images/about-1.jpg.webp" alt=""/>
        </div>

        <div className= 'sec2div2'>
          <h1>
            Why Choose Us
          </h1>

          <div className='sec2div2div1'>
            <div className='sec2div2div1div1'>
              <div className='sec2icon'>
                <img src={stethoscope} alt=""/>
              </div>

              <div className='sec2text'>
                <h3>
                  Care Advices
                </h3>
                <p>
                  Far far away, behind the word mountains, far from the countries.
                </p>
              </div>

            </div>

            <div className='sec2div2div1div1'>
              <div className='sec2icon'>
                <img src={customer} alt=""/>
              </div>

              <div className='sec2text'>
                <h3>
                 Customer Supports
                </h3>
                <p>
                  Far far away, behind the word mountains, far from the countries.
                </p>
              </div>

            </div>

            <div className='sec2div2div1div1'>
              <div className='sec2icon'>
                <img src={emergency} alt=""/>
              </div>

              <div className='sec2text'>
                <h3>
                  Emergency Services
                </h3>
                <p>
                  Far far away, behind the word mountains, far from the countries.
                </p>
              </div>

            </div>

            <div className='sec2div2div1div1'>
              <div className='sec2icon'>
                <img src={volunteer} alt=""/>
              </div>

              <div className='sec2text'>
                <h3>
                  Veterinary Help
                </h3>
                <p>
                  Far far away, behind the word mountains, far from the countries.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
      {/* section 3 */}
      <div className='sec3'>
        <div className='sec3div1'>
          <h1>50</h1>
          <p>Customer</p>
        </div>

        <div>
          <h1>8500</h1>
          <p>Professionals</p>
        </div>

        <div>
          <h1>20</h1>
          <p>Products</p>
        </div>

        <div>
          <h1>50</h1>
          <p>Pets Hosted</p>
        </div>

      </div>

      <div className='sec4'>
        <div className='sec4div1'>
          <h1> Frequently Asks Questions </h1>
          <p>Far far away, behind the word mountains, far from the countries Vokalia and <br/> Consonantia, there live the blind texts.</p>

          <div className='sec4div1div1'>
            <div className='sec4div1div1div1'>
              <div style={{backgroundColor:choice0 === true?"#00bd56":"white"}} onClick={()=>setChoice0(!choice0)} className='sec4div1div1div1div1'>
                <p style={{color:choice0 === true? "white":"#323233"}}>
                  How To Train Your Pet Dog
                </p>

                {
                  choice0===true ? <img src={minus} alt=''/>:<img src={plus} alt=''/>
                }


              </div>
              {
                choice0 === true && <div className='sec4div1div1div1div2'>
                <p>
                  1. Far far away, behind the word mountains
                </p>

                <p>
                  2. Consonantia, there live the blind texts
                </p>

                <p>
                  3. When she reached the first hills of the Italic Mountains
                </p>

                <p>
                  4. Bookmarksgrove, the headline of Alphabet Village
                </p>

                <p>
                  5. Separated they live in Bookmarksgrove right
                </p>

              </div>
              }

              
            </div>

            <div className='sec4div1div1div1'>
              <div style={{backgroundColor:choice1 === true?"#00bd56":"white"}} onClick={()=>setChoice1(!choice1)} className='sec4div1div1div1div1'>
                <p style={{color:choice1 === true? "white":"#323233"}}>
                  How To Manage Your Pets
                </p>

                {
                  choice1===true ? <img src={minus} alt=''/>:<img src={plus} alt=''/>
                }


              </div>
              {
                choice1 === true && <div className='sec4div1div1div1div2'>
                <p>
                  1. Far far away, behind the word mountains
                </p>

                <p>
                  2. Consonantia, there live the blind texts
                </p>

                <p>
                  3. When she reached the first hills of the Italic Mountains
                </p>

                <p>
                  4. Bookmarksgrove, the headline of Alphabet Village
                </p>

                <p>
                  5. Separated they live in Bookmarksgrove right
                </p>

              </div>
              }

              
            </div>

            <div className='sec4div1div1div1'>
              <div style={{backgroundColor:choice2 === true?"#00bd56":"white"}} onClick={()=>setChoice2(!choice2)} className='sec4div1div1div1div1'>
                <p style={{color:choice2 === true? "white":"#323233"}}>
                  What Is The Best Grooming For Your Pets
                </p>

                {
                  choice2===true ? <img src={minus} alt=''/>:<img src={plus} alt=''/>
                }


              </div>
              {
                choice2 === true && <div className='sec4div1div1div1div2'>
                <p>
                  1. Far far away, behind the word mountains
                </p>

                <p>
                  2. Consonantia, there live the blind texts
                </p>

                <p>
                  3. When she reached the first hills of the Italic Mountains
                </p>

                <p>
                  4. Bookmarksgrove, the headline of Alphabet Village
                </p>

                <p>
                  5. Separated they live in Bookmarksgrove right
                </p>

              </div>
              }

              
            </div>

            <div className='sec4div1div1div1'>
              <div style={{backgroundColor:choice3 === true?"#00bd56":"white"}} onClick={()=>setChoice3(!choice3)} className='sec4div1div1div1div1'>
                <p style={{color:choice3 === true? "white":"#323233"}}>
                  What Are Those Requirements For Sitting Pets
                </p>

                {
                  choice3===true ? <img src={minus} alt=''/>:<img src={plus} alt=''/>
                }


              </div>
              {
                choice3 === true && <div className='sec4div1div1div1div2'>
                <p>
                  1. Far far away, behind the word mountains
                </p>

                <p>
                  2. Consonantia, there live the blind texts
                </p>

                <p>
                  3. When she reached the first hills of the Italic Mountains
                </p>

                <p>
                  4. Bookmarksgrove, the headline of Alphabet Village
                </p>

                <p>
                  5. Separated they live in Bookmarksgrove right
                </p>

              </div>
              }

              
            </div>
          </div>

        </div>

        <div className='sec4div2'>

        </div>

      </div>

      <div className='nownow'>
        <Carousel 
        responsive={responsive}
        autoPlay={true}
        infinite={true}
        autoPlaySpeed={5000}
        showDots={true}
        containerClass='carousel-container'
        arrows={false}
        >
        <div style={{height:"400px",width:"300px"}}
        > <img style={{height:"80%",width:"100%"}}
          src="https://xtratheme.com/elementor/car-auto-parts/wp-content/uploads/sites/129/2024/11/vehicle-auto-transmission-1000x746.png" 
          alt="" />
        </div>
        <div style={{height:"400px",width:"300px"}}
        > <img style={{height:"80%",width:"100%"}}
          src="https://xtratheme.com/elementor/car-auto-parts/wp-content/uploads/sites/129/2024/11/p12.jpg" 
          alt="" />
        </div>
        <div style={{height:"400px",width:"300px"}}
        > <img style={{height:"80%",width:"100%"}}
          src="https://xtratheme.com/elementor/car-auto-parts/wp-content/uploads/sites/129/2024/11/vehicle-auto-transmission-1000x746.png" 
          alt="" />
        </div>
        <div style={{height:"400px",width:"300px"}}
        > <img style={{height:"80%",width:"100%"}}
          src="https://xtratheme.com/elementor/car-auto-parts/wp-content/uploads/sites/129/2024/11/p9.jpg" 
          alt="" />
          </div>
        <div style={{height:"400px",width:"300px"}}
        > <img style={{height:"80%",width:"100%"}}
          src="https://xtratheme.com/elementor/car-auto-parts/wp-content/uploads/sites/129/2024/11/image-2-1000x781.png" 
          alt="" />
          </div>
        <div style={{height:"400px",width:"300px"}}
        > <img style={{height:"80%",width:"100%"}}
          src="https://xtratheme.com/elementor/car-auto-parts/wp-content/uploads/sites/129/2024/11/catalytic-1000x719.png" 
          alt="" />
          </div>
        <div style={{height:"400px",width:"300px"}}
        > <img style={{height:"80%",width:"100%"}}
          src="https://xtratheme.com/elementor/car-auto-parts/wp-content/uploads/sites/129/2024/11/auto-transmission-768x573.png" 
          alt="" />
          </div>
        <div style={{height:"400px",width:"300px"}}
        > <img style={{height:"80%",width:"100%"}}
          src="https://xtratheme.com/elementor/car-auto-parts/wp-content/uploads/sites/129/2019/02/package8-1.jpg" 
          alt="" />
          </div>
      </Carousel>;
      </div>

    </div>
  )
}

export default Home