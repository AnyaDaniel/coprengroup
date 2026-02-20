import React from 'react';

export default function CompanyInfo() {

    return (
        <div id='mission' className='dark:bg-darkmode pt-20'>
            <div className='estate-summary-bg md:bg-transparent bg-primary'>
                <div className='bg-primary container lg:max-w-screen-xl md:max-w-screen-md mx-auto px-8 rounded-lg'>
                    <div className='grid grid-cols-1 md:grid-cols-3 '>
                        <div className='flex lg:flex-row flex-col justify-center items-center md:border-r border-border py-10 px-4 md:px-4' data-aos="fade-right">
                            <p className='text-[60px] leading-[1.2] mr-4 text-white'>EPC</p>
                            <p className='text-2xl text-white'>Engineering • Procurement • Construction</p>
                        </div>
                        <div className='flex lg:flex-row flex-col justify-center items-center md:border-r border-border py-10 px-4 md:px-4' data-aos="fade-up">
                            <p className='text-[60px] leading-[1.2] mr-4 text-white'>S.T.R.I.V.E</p>
                            <p className='text-2xl text-white'>Our Core Values Framework</p>
                        </div>
                        <div className='flex lg:flex-row flex-col justify-center items-center py-10 px-4 md:px-4' data-aos="fade-left">
                            <p className='text-[60px] leading-[1.2] mr-4 text-white'>Vision</p>
                            <p className='text-2xl text-white'>First Choice EPC Partner</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}