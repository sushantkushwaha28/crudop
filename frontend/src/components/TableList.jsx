const TableList = () => {
    const client = [{
        id:1,
        name : "sushant",
        email:"sushantkushwaha289@gmail.com",
        job:"developer",
        rate:"100",
        isactive:true
    },
    {
        id:2,
        name : "john",
        email:"john@gmail.com",
        job:"designer",
        rate:"200",
        isactive:false    
    },
    {
        id:3,
        name : "doe",
        email:"sdf@gmail.com",
        job:"manager",
        rate:"300",
        isactive:true
    }]
  return (
    <>
    <div className="overflow-x-auto mt-10">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Job</th>
        <th>Rate</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
        {client.map((clients)=>{
            return(
                <tr>
                    <th>{clients.name}</th>
            <td>sushantkushwaha289@gmail.com</td>
            <td> Developer </td>
            <td> 9.9</td>
            <td>true</td>
            </tr>
            )
        })}
    </tbody>
  </table>
</div>
    </>
  )
}
export default TableList