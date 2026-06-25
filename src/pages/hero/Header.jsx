import './Header.css'

export default function Header() {
    return(
        <header className="header">
            <div className="main-container">
                <div className="content" id='one'>
                    <h1 className='name'>hi, emmanuel uma here <span role="img" className='wave' aria-label="waving hand">👋</span></h1>
                    <h1>a <span>creative product designer</span> <br/> who creates experiences that <br/> are meant to be lived.</h1>
                    <p>currently a senior peoduct designer at new york, usa,<br/> crafting the design and user experience for native products <br/> designer at new york, usa.</p>
                    <div>
                        <button className='one'>hire me</button> 
                        <button className='two'>see project portfolio</button>
                    </div>
                </div>
                <div className="content" id='two'></div>
            </div>
            <div className="percent-container">
                <div className="child">
                    <h2>90%</h2>
                    <p>trust us for their next project</p>
                </div>
                <div className="child">
                    <h2>200+</h2>
                    <p>building quality product</p>
                </div>
                <div className="child">
                    <h2>2018</h2>
                    <p>6 years impactful experience </p>
                </div>
                <div className="child">
                    <h2>80+</h2>
                    <p>outstanding product</p>
                </div>
            </div>
            <div className="empty"></div>
        </header>
    )
}