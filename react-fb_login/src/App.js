import React, { useState } from "react";
import FacebookLogin from "react-facebook-login";
import { Container, Card, Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [login, setLogin] = useState(false);
  const [fbName, setFbName] = useState("");
  const [fbEmail, setFbEmail] = useState("");
  const [fbPic, setFbPic] = useState("");

  const responseFacebook = (response) => {
    console.log(response);
    if (response.accessToken) {
      setLogin(true);
      setFbName(response.name);
      setFbEmail(response.email);
      setFbPic(response.picture.data.url);
    } else {
      setLogin(false);
    }
  };

  return (
    <>
      <Container className="mt-5">
        <Card className="p-4">

          {!login ? (
            <>
              <h3 className="mb-4 text-center">Login</h3>
              <LoginForm />

              <div className="text-center mt-3">
                <FacebookLogin
                  appId="1326237172320754"
                  fields="name,email,picture"
                  callback={responseFacebook}
                  icon="fa-facebook"
                />
              </div>
            </>
          ) : (
            <Home fbname={fbName} fbemail={fbEmail} fbpic={fbPic} />
          )}

        </Card>
      </Container>
    </>
  );
}

// Login Form Component
function LoginForm() {
  return (
    <Form>
      <Form.Group>
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" placeholder="Enter email" />
      </Form.Group>

      <Form.Group className="mt-2">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" />
      </Form.Group>

      <Button variant="success" className="mt-3" style={{ width: "100%" }}>
        Login
      </Button>
    </Form>
  );
}

// Home Component
function Home({ fbname, fbemail, fbpic }) {
  return (
    <div className="text-center">
      <h2>Welcome {fbname}</h2>
      <p>{fbemail}</p>
      <img src={fbpic} alt="profile" style={{ borderRadius: "50%" }} />
    </div>
  );
}

export default App;
