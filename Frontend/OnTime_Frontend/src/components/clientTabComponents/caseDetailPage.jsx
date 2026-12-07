import React from 'react'

const sampleText1 = "Lorem ipsum dolor sit amet. Ut dolorum dignissimos aut iure repellendus At aliquid tempore a natus officiis. Est voluptas nobis est vitae labore ea culpa minus qui totam ullam quo eaque rerum eos nemo maiores! Qui galisum neque et voluptatem repellat et omnis consequatur! Sit itaque autem sed minima velit aut sunt voluptas non omnis provident! </p><p>Ut exercitationem dicta At rerum possimus sit sequi accusantium. In voluptas magnam vel molestiae nesciunt in mollitia exercitationem est quasi illum sed numquam consequatur. Ad suscipit blanditiis et alias aliquid eum eveniet omnis et omnis aperiam nam fugiat sint cum omnis ipsa? In tempore consequuntur sit ipsam ipsa sit officiis Quis. </p><p>Est incidunt consequatur qui labore aliquid et ratione modi. Ut commodi architecto sed nulla dolores et voluptatibus corrupti sed suscipit ullam aut quisquam dolorem est rerum repellat et accusantium nihil! Aut quas enim est labore fugit id dolor consequatur. Est animi quas ut fugiat sapiente et magnam voluptatibus."

const ClientDetailPage = () => {
    return (
        <div className="mainContainer">
            <ul style={{padding:0}}>
                {Array.from({length : 10},(_,index)=>(
                    <li className={"caseDetail"}>
                        <div style={{flex:"25%"}}>
                            <div style={{fontSize:'20px',fontWeight:"bolder"}}>#{String(501503+index)}</div>
                            <div style={{margin:'8px 0'}}>
                                <div>30/10/2026</div>
                                <div>10:00-12:00</div>
                            </div>
                            <div style={{margin:'8px 0'}}>
                                <div>AOK: 1.5</div>
                                <div>KM: 30.5</div>
                            </div>
                        </div>
                        <div style={{flex:"50%",margin:'0 16px'}}>
                            <div style={{fontSize:'20px',fontWeight:"bolder"}}>Internal Description</div>
                            <div style={{textWrap:'wrap'}}>{sampleText1}</div>
                        </div>
                        <div style={{flex:"50%",margin:'0 16px'}}>
                            <div style={{fontSize:'20px',fontWeight:"bolder"}}>External Description</div>
                            <div>{sampleText1}</div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ClientDetailPage