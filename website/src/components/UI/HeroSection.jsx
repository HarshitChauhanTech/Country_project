import { FaLongArrowAltRight } from "react-icons/fa";



export const HeroSection = ()=>{
    return (

                <main className="hero-section main">
                    <div className="container grid grid-two-cols">
                        <div className="hero-content">
                            <h1 className="heading-xl">
                                Explore the World, One Country at a Time
                            </h1>
                            <p className="paragraph">
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                                Saepe officia dicta sit odit. Aut sunt maxime accusantium saepe.
                                 Placeat, error exercitationem? Laborum voluptas distinctio officiis at tempore minima omnis ut?
                            </p>
                            <button className="btn btn-darken btn-inline bg-white-box">
                                Start Exploring <FaLongArrowAltRight />
                            </button>
                        </div>
        
                        <div className="hero-image">
                            <img src="/images/World.jpg" alt="World beauty" className="banner-image"/>
                        </div>
                    </div>
                </main>
    )
}