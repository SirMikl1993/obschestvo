"use client";
import ArrowRight from "@/assets/arrow-right.svg";
import starImage from "@/assets/star.png";
import springImage from "@/assets/spring.png";
import {motion, useScroll, useTransform} from "framer-motion";
import {useRef} from "react";
import Image from "next/image";

export const CallToAction = () => {
    const sectionRef = useRef(null);
    const {scrollYProgress} = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });
    const translateY = useTransform(scrollYProgress, [0,1], [-150, 150]);
    return (
        <section ref={sectionRef} className="bg-gradient-to-b from-white to-[#D2DCFF] py-24 overflow-x-clip">
            <div className="container">
                <div className="section-heading relative">
                    <h2 className="section-title">
                        Проникайся атмосферой ОББ
                    </h2>
                    <p className="section-description mt-5">
                        ОББ поможет вам достичь прогресса и мотивировать свой успех.
                    </p>
                    <motion.img src={starImage.src} alt="Star Image" width={360} className="absolute -left-[350px] -top-[137px]" style={{translateY,}}/>
                    <motion.img src={springImage.src} alt="Spring Image" width={360} className="absolute -right-[331px] -top-[19px]" style={{translateY,}}/>
                </div>
                <div className="flex justify-center gap-2 mt-10">
                    <button className="btn btn-primary">Внедрись</button>
                    <button className="btn btn-text gap-1">
                        <span>Стань ОББшником уже сегодня</span>
                        <Image src ={ArrowRight} alt="" className="h-5 w-5"/>
                    </button>
                </div>
            </div>
        </section>
    );
};
