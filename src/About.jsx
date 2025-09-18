import profileImg from "./download.jpg";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./About.css"
function About(){
    return(
        <div className="afirst">
            <h2 className="ahfirst">About This App</h2>
            <div className="divide">
            <p className="para">
                <ul>
                    <li>The Calorie Tracker app helps users calculate their daily calorie needs based on weight, height, age, and gender.</li>
                    <li>It provides personalized recommendations to maintain, lose, or gain weight depending on fitness goals.</li>
                    <li>Users can log their meals and snacks to track calorie intake throughout the day.</li>
                    <li>The app compares consumed calories with the recommended daily allowance to monitor progress.</li>
                    <li>It includes a simple and user-friendly interface for quick food entry and updates.</li>
                    <li>It includes a simple and user-friendly interface for quick food entry and updates.</li>
                    <li>Users can update their profile anytime if their weight, height, or activity level changes.</li>
                    <li>Progress charts and summaries help visualize daily and weekly calorie balance.</li>
                    <li>The app motivates users to stay consistent with healthy eating habits.</li>
                    <li>It is a helpful tool for anyone looking to manage diet, fitness, or overall health.</li>
                </ul>
                                      
            </p>
            <img src={profileImg}  className="img"alt="profile" ></img>
            </div>


        </div>
    )
}
export default About;