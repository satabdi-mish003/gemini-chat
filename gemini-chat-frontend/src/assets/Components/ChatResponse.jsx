const ChatResponse = ({response}) => {
    if(!response){
        return null;
    }
    const {candidates, usageMetadata} =response;
    return(
       <div className="container my-4">
        <h3>Response</h3>
      {candidates.map((candidate, index) =>(
       <div class="card md-3" key={index}>
        <div class="card-body">
        <h5 class="card-title">Candidate {index+1}</h5>
        <p class="card-text">{candidate.content.parts[0].text}</p>
        <h6>Citations:</h6>
        <ul>
            {candidate?.citationMetadata?.citationSources.map((source, idx) => 
            <li key={idx}>
                <a href={source.url} target="_blank">
                    {source.url}
                </a>{" "}
                (indexes: {source.startIndex}-{source.endIndex})
            </li>
            )}
        </ul>
        </div>
        </div>
      ))}
       </div>
    )
}

export default ChatResponse;