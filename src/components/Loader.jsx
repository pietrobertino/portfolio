
import { Tailspin } from 'ldrs/react'
import 'ldrs/react/Tailspin.css'

export default function Loader() {

    return (
        <div className=' d-flex align-items-center justify-content-center h-100'>
            <Tailspin
                size="100"
                stroke="5"
                speed="0.9"
                color="#9B8CFF"

            />
        </div>
    )
}