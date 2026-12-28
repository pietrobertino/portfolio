
import { Tailspin } from 'ldrs/react'
import 'ldrs/react/Tailspin.css'

export default function Loader() {

    return (
        <div className='loader'>
            <Tailspin
                size="100"
                stroke="5"
                speed="0.9"
                color="#9B8CFF"

            />
        </div>
    )
}