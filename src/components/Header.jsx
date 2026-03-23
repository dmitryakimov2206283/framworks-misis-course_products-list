
function Header({ onClick }) {

    return (
        <>
            <header onClick={() => onClick()}>
                <h2>Products list</h2>
            </header>
        </>
    )
}

export default Header
