export const Contact = ()=>{
 const handelFormSubmit = (formData)=>{
    console.log(formData.entries())
    const formInputData= Object.fromEntries(formData.entries());
    console.log(formInputData)
 }


    return (
        <section className="section-contact">
            <h2 className="container-title">Contact Us</h2>

<div className="contact-wrapper container">


        <form action={handelFormSubmit} >
        <input type="text" required autoComplete="false" placeholder="Enter Your name" name="username" />
        
        <input type="email" required autoComplete="false" placeholder="Enter Your email" name="email" className="form-control" />
        
        <textarea className="form-control" row="10" placeholder="Enter your message" name="message" required autoComplete="false"></textarea>

        <button type="submit" value="send">Send</button>
        </form>
</div>
        </section>
    )
}







  