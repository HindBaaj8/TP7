export default function(props){
    return(
        <div>
            <h1>Event Planner</h1>
           <span><p>{props.totalEvents} evenements</p><p>{props.totalfavoris} favoris</p></span>
        </div>
    )
}