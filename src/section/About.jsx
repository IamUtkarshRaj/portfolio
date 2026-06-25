import { useState, useEffect, useRef } from 'react';
import Globe from 'react-globe.gl';

import Button from '../components/Button.jsx';

const About = () => {
    const globeRef = useRef();

    useEffect(() => {
        if (globeRef.current) {
            // Let the globe load first
            setTimeout(() => {
                globeRef.current.pointOfView(
                    { lat: 28.5355, lng: 77.3910, altitude: 1.5 }, // Your location + zoom
                    2000 // animation duration in ms
                );
            }, 500); // small delay so it renders before animating
        }
    }, []);

    const locations = [
        { lat: 28.5355, lng: 77.3910, text: 'Noida, India', color: 'orange', size: 0.5 }
    ];
    const [hasCopied, setHasCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(' work.utkarshraj@gmail.com');
        setHasCopied(true);

        setTimeout(() => {
            setHasCopied(false);
        }, 2000);
    };

    return (
        <section className="c-space my-20" id="about">
            <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">
                <div className="col-span-1 xl:row-span-3">
                    <div className="grid-container relative overflow-hidden rounded-xl">

                        {/* Image wrapper */}
                        <div className="relative w-full sm:h-[276px] h-fit">
                            {/* Grayscale image */}
                            <img
                                src="assets/grid1.png"
                                alt="grid-1"
                                className="absolute inset-0 w-full h-full object-contain"
                            />

                            {/* Colored image */}
                            <img
                                src="assets/grid1-color1.png"
                                alt="grid-1"
                                className="absolute inset-0 w-full h-full object-contain opacity-0 scale-100 hover:opacity-100 hover:scale-105 transition-all duration-700 ease-in-out"
                            />
                        </div>

                        {/* Text content (separate div so it's unaffected) */}
                        <div className="relative z-10 mt-4">
                            <p className="grid-headtext">Hi, I’m Utkarsh Raj</p>
                            <p className="grid-subtext">
                                As a recent BTech graduate, I am passionate about web development and eager to build my career in both frontend and backend technologies.
                            </p>
                        </div>

                    </div>
                </div>



                <div className="col-span-1 xl:row-span-3">
                    <div className="grid-container">
                        <img src="/assets/grid2.png" alt="grid-2" className="w-full sm:h-[276px] h-fit object-contain" />

                        <div>
                            <p className="grid-headtext">Tech Stack</p>
                            <p className="grid-subtext">
                                I specialize in a variety of languages, frameworks, and tools that allow me to build robust and scalable
                                applications
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-span-1 xl:row-span-4">
                    <div className="grid-container">
                        <div className="rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center">
                            <Globe
                                ref={globeRef}
                                height={326}
                                width={326}
                                backgroundColor="rgba(0, 0, 0, 0)"
                                showAtmosphere={true}
                                atmosphereColor="lightskyblue"
                                atmosphereAltitude={0.25}
                                globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
                                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                                backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"

                                // Location points
                                pointsData={locations}
                                pointLat="lat"
                                pointLng="lng"
                                pointColor={() => 'orange'}
                                pointAltitude={0.1}
                                pointRadius={0.2}
                                pointLabel="text"

                                // Optional: add ripple animation to highlight location
                                ringsData={locations}
                                ringLat="lat"
                                ringLng="lng"
                                ringColor={() => 'orange'}
                                ringMaxRadius={2}
                                ringPropagationSpeed={2}
                                ringRepeatPeriod={2000}
                            />
                        </div>
                        <div>
                            <p className="grid-headtext">I’m very flexible with time zone communications & locations</p>
                            <p className="grid-subtext">I&apos;m based in Noida, India and open to remote work over India.</p>
                            <Button id="contact-me" name="Contact Me" isBeam containerClass="w-full mt-10"
                                onClick={() => {
                                    const section = document.getElementById('contact');
                                    if (section) section.scrollIntoView({ behavior: 'smooth' });
                                }} />
                        </div>
                    </div>
                </div>

                <div className="xl:col-span-2 xl:row-span-3">
                    <div className="grid-container">
                        <img src="assets/grid3.png" alt="grid-3" className="w-full sm:h-[266px] h-fit object-contain" />

                        <div>
                            <p className="grid-headtext">My Passion for Coding</p>
                            <p className="grid-subtext">
                                I love solving problems and building things through code. Programming isn&apos;t just my
                                profession—it&apos;s my passion. I enjoy exploring new technologies, and enhancing my skills.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="xl:col-span-1 xl:row-span-2">
                    <div className="grid-container">
                        <img
                            src="assets/grid4.png"
                            alt="grid-4"
                            className="w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top"
                        />

                        <div className="space-y-2">
                            <p className="grid-subtext text-center">Contact me</p>
                            <div className="copy-container" onClick={handleCopy}>
                                <img src={hasCopied ? 'assets/tick.svg' : 'assets/copy.svg'} alt="copy" />
                                <p className="lg:text-2xl md:text-xl font-medium text-gray_gradient text-white">work.utkarshraj@gmail.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;