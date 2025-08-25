export const Detail = ({ prof, setProf }) => {
    return (<div>
        <h3>Information of Product</h3>
        {
            prof.length
                ?
                <table className="table table-danger table-bordered" style={{ fontFamily: "gabriola" }}>
                    <thead>
                        <tr>
                            <th>Category</th>
                            <th>Titles</th>
                            <th>Pirce</th>
                            <th>Description</th>
                            <th>Images</th>
                        </tr>
                    </thead>
                    <tbody>
                        {prof.map((elm, id) => {
                            return (<tr key={id}>
                                <td>{elm.category}</td>
                                <td>{elm.title}</td>
                                <td>{elm.price}$</td>
                                <td>{elm.description}</td>
                                <td><img src={elm.image} width={100} height={100} /> </td>

                            </tr>)
                        })}

                    </tbody>


                </table>
                :
                <></>
        }
    </div>)
}