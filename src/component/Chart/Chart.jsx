import React from 'react';
import { useLoaderData } from 'react-router';
import { Bar, BarChart, Line, LineChart, RadialBarChart, Tooltip, XAxis, YAxis } from 'recharts';

const Chart = () => {
    const book = useLoaderData()
    return (
        <div className='max-w-[1140px] mx-auto items-center flex justify-center'>

            <BarChart width={500} height={500} data={book}>
                <XAxis dataKey="bookName" ></XAxis>
                <YAxis />
                <Bar dataKey='totalPages' fill="#8884d8"  ></Bar>
            </BarChart>
        </div>
    );
};

export default Chart;