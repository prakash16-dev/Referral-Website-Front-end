import { Component } from 'react';
import Cookies from 'js-cookie'
import './index.css';

class LoginForm extends Component {
    state = {
        email: '',
        password: '',
        isShowError: false,
        errorMsg: "",
    }

    handleEmailChange = (event) => {
        this.setState({ email: event.target.value });
    }

    handlePasswordChange = (event) => {
        this.setState({ password: event.target.value });
    }

    onSubmitSuccess = token => {
        const { history } = this.props
        Cookies.set('jwt_token', token, { expires: 30 })
        history.replace('/')
    }

    onSubmitFailure = errorMsg => {
        this.setState({ isShowError: true, errorMsg })
    }

    renderPasswordField = () => {
        const {password} = this.state
        return(
            <>
            <label htmlFor="password" className="input-label">Password</label>
                            <input value={password} onChange={this.handlePasswordChange} type="password" id="password" className="password-input-field" placeholder="Enter your password" />
            </>
        )
    }

    onSubmitForm = async (event) => {
        event.preventDefault();
        const { email, password } = this.state;
        const userDetails = { email, password };
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userDetails)
        };
        const response = await fetch("https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin", options);
        const responseData = await response.json();
        console.log(response);
        if(response.ok === true){
            this.onSubmitSuccess(responseData.data.token)
        }else{
            this.onSubmitFailure(responseData.message)
        }
    }

    render() {
        const { email, password, isShowError, errorMsg } = this.state;
        return (
            <div className="container">
                <div className="login-form-container">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFPn1PHId4yAGltID-EWZf_Z-GcbEuvpZbC5bv_gkII_B5Bnlz_0-P5Ss&s=1000" alt="login website logo" className="login-website-logo" />
                    <div className="login-form">
                        <h1 className="login-heading">Welcome</h1>
                        <p className="tagline">Sign in to open your referral dashboard</p>
                        <form className="form-container" onSubmit={this.onSubmitForm}>
                            <label htmlFor="email" className="input-label">Email</label>
                            <input onChange={this.handleEmailChange} type="text" value={email} id="email" className="username-input-field" placeholder="you@example.com" />
                            <label htmlFor="password" className="input-label">Password</label>
                            <input value={password} onChange={this.handlePasswordChange} type="password" id="password" className="password-input-field" placeholder="Enter your password" />
                            <button type="submit" className="login-button">Sign In</button>
                            {isShowError && <p className="error-message">*{errorMsg}</p>}
                        </form>
                    </div>
                </div>
            </div>
        );
    }
}

export default LoginForm;
