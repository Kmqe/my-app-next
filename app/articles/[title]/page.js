

const ShowArticlePage = ({ params }) => {
    console.log(params)
    return (
        <div>
            <h1>Show Article</h1>
            <h1>{params.title}</h1>
        </div>
    )
}

export default ShowArticlePage