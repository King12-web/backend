const UserModel = require("../models/user.model");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
const cloudinary = require("cloudinary").v2;
dotenv.config();

// app.post("/register", )

let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.APP_MAIL,
    pass: process.env.MAIL_PASS,
  },
});

cloudinary.config({
  api_key: process.env.CLOUD_KEY,
  cloud_name: process.env.CLOUD_NAME,
  api_secret: process.env.CLOUD_SECRET
})

const WHATSAPP_LINK =
  "https://wa.me/2348104906574?text=Hello%20King%27s%20tech%2C%20I%20would%20like%20to%20discuss%20a%20project.";

const welcomeEmailTemplate = (fullname) => {
  const font = "font-family:'Segoe UI',Helvetica,Arial,sans-serif;";

  const services = [
    ["&#127760;", "Business websites", "Fast, modern websites that look great on phones, tablets and desktops."],
    ["&#128187;", "Web applications", "Custom dashboards, portals and platforms built around how you work."],
    ["&#128722;", "Online stores", "E-commerce sites that showcase your products and help you sell online."],
    ["&#9881;&#65039;", "Backend &amp; APIs", "Secure servers, databases, user logins and third-party integrations."],
    ["&#128736;&#65039;", "Maintenance &amp; support", "Bug fixes, updates and improvements to keep your site running well."],
  ];

  const serviceCards = services
    .map(
      ([icon, title, description]) => `
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px;background-color:#f7f6ff;border:1px solid #ebe8ff;border-radius:12px;">
                  <tr>
                    <td width="48" valign="top" style="padding:18px 0 18px 18px;font-size:24px;line-height:1.3;">${icon}</td>
                    <td valign="top" style="padding:18px 18px 18px 8px;">
                      <p style="margin:0 0 4px 0;${font}font-size:16px;font-weight:bold;color:#1e1b4b;">${title}</p>
                      <p style="margin:0;${font}font-size:14px;line-height:1.6;color:#55536e;">${description}</p>
                    </td>
                  </tr>
                </table>`
    )
    .join("");

  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Welcome to King's tech</title>
  </head>
  <body style="margin:0;padding:0;background-color:#eeedf7;">
    <div style="display:none;font-size:0;line-height:0;max-height:0;overflow:hidden;">
      Let's turn your idea into a website or web app that works for you.
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eeedf7;">
      <tr>
        <td align="center" style="padding:32px 12px;">

          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border-radius:18px;overflow:hidden;">

            <!-- Hero -->
            <tr>
              <td align="center" style="background-color:#1e1b4b;padding:44px 32px;">
                <p style="margin:0 0 22px 0;${font}font-size:13px;font-weight:bold;letter-spacing:4px;text-transform:uppercase;color:#fcd34d;">
                  &#128081; King's tech
                </p>
                <h1 style="margin:0 0 12px 0;${font}font-size:30px;line-height:1.3;color:#ffffff;">
                  Welcome, ${fullname}!
                </h1>
                <p style="margin:0;${font}font-size:16px;line-height:1.6;color:#ddd6fe;">
                  Your ideas deserve a great home on the web.
                </p>
              </td>
            </tr>

            <!-- Intro -->
            <tr>
              <td style="padding:34px 32px 8px 32px;">
                <p style="margin:0 0 16px 0;${font}font-size:16px;line-height:1.7;color:#34324a;">
                  I'm a <strong>full-stack web developer</strong>, which means I can handle your project from start to finish: the design you see, the logic behind it and the database that holds it all together.
                </p>
                <p style="margin:0;${font}font-size:16px;line-height:1.7;color:#34324a;">
                  Whether you're starting from scratch or improving something you already have, here's how I can help.
                </p>
              </td>
            </tr>

            <!-- Services -->
            <tr>
              <td style="padding:26px 32px 8px 32px;">
                <p style="margin:0 0 16px 0;${font}font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#6d28d9;">
                  What I can do for you
                </p>${serviceCards}
              </td>
            </tr>

            <!-- Call to action -->
            <tr>
              <td align="center" style="padding:22px 32px 38px 32px;">
                <h2 style="margin:0 0 8px 0;${font}font-size:22px;color:#1e1b4b;">Have a project in mind?</h2>
                <p style="margin:0 0 22px 0;${font}font-size:15px;line-height:1.6;color:#55536e;">
                  Send me a message and let's talk about it.
                </p>
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" style="background-color:#128c4a;border-radius:50px;">
                      <a href="${WHATSAPP_LINK}" style="display:inline-block;padding:15px 34px;${font}font-size:15px;font-weight:bold;color:#ffffff;text-decoration:none;">
                        &#128172; Chat with me on WhatsApp
                      </a>
                    </td>
                  </tr>
                </table>
                <p style="margin:16px 0 0 0;${font}font-size:14px;color:#55536e;">
                  WhatsApp: <a href="${WHATSAPP_LINK}" style="color:#4338ca;font-weight:bold;text-decoration:none;">08104906574</a>
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td align="center" style="background-color:#1e1b4b;padding:26px 32px;">
                <p style="margin:0 0 6px 0;${font}font-size:15px;font-weight:bold;color:#ffffff;">King's tech</p>
                <p style="margin:0;${font}font-size:13px;color:#c4b5fd;">Full-stack web development</p>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>
  </body>
</html>
`;
};

const registerUser = async (req, res) => {
  const { firstname, lastname, email, password, photo } = req.body;
  try {
    const saltround = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, saltround);
    const image = await cloudinary.uploader.upload(photo, {
      resource_type: "image",
    });
    const user = await UserModel.create({
      firstname,
      lastname,
      email,
      password: hashedPassword,
      photo: {
        public_id: image.public_id,
        secure_url: image.secure_url
      }
    });

    const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "5h",
    });

    const fullname = `${firstname} ${lastname}`;

    let mailOptions = {
      from: { name: "King's tech", address: process.env.APP_MAIL },
      bcc: ["olarinde.uk@gmail.com", "ddavis213b@gmail.com", "aminahodun22@gmail.com", "faruqy124@gmail.com", "sikiruhmd@gmail.com", "petertoyins19@gmail.com", "kh9185197@gmail.com", "onifadjosh@gmail.com"],
      subject: `Welcome to King's tech, ${firstname} \u2014 let's build something great`,
      text: [
        `Welcome, ${fullname}!`,
        "",
        "I'm a full-stack web developer, which means I can handle your project from start to finish: the design you see, the logic behind it and the database that holds it all together.",
        "",
        "What I can do for you:",
        "  \u2022 Business websites \u2014 fast, modern and mobile-friendly",
        "  \u2022 Web applications \u2014 custom dashboards, portals and platforms",
        "  \u2022 Online stores \u2014 showcase your products and sell online",
        "  \u2022 Backend & APIs \u2014 servers, databases, logins and integrations",
        "  \u2022 Maintenance & support \u2014 fixes, updates and improvements",
        "",
        "Have a project in mind? Chat with me on WhatsApp: 08104906574",
        WHATSAPP_LINK,
        "",
        "\u2014 King's tech",
      ].join("\n"),
      html: welcomeEmailTemplate(fullname),
    };

    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log(error);
      } else {
        console.log("Email sent: " + info.response);
      }
    });

    res.status(201).send({
      message: "Account registered succesfully",
      data: {
        firstname,
        lastname,
        email,
        password: user.password,
        token,
      },
    });
  } catch (error) {
    console.log(error);
    if (error.code === 11000) {
      res.status(400).send({
        message: "Account already exists",
      });
    } else {
      res.status(400).send({
        message: "Account creation failed",
      });
    }
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const isUser = await UserModel.findOne({ email }).select("+password");

    if (!isUser) {
      return res.status(400).send({
        message: "Invalid credentials",
      });

      return;
    }

    const isMatch = await bcryptjs.compare(password, isUser.password);
    if (!isMatch) {
      res.status(400).send({
        message: "Invalid credentials",
      });
      return;
    }

    const token = await jwt.sign({ id: isUser._id }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "5h",
    });
    res.status(200).send({
      message: "Login successful",
      data: {
        email,
        firstname: isUser.firstname,
        lastname: isUser.lastname,
        token,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Cannot login user at this time",
    });
  }
};

// app.get("/getUsers", )

const fetchUsers = async (req, res) => {
  try {
    const users = await UserModel.find();
    res.status(200).send({
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Failed to fetch users",
    });
  }
};

const fetchUserById = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id);
    if (!user) {
      return res.status(404).send({
        message: "User not found",
      });
    }
    res.status(200).send({
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Failed to fetch user",
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const user = await UserModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!user) {
      return res.status(404).send({
        message: "User not found",
      });
    }
    res.status(200).send({
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Failed to update user",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await UserModel.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).send({
        message: "User not found",
      });
    }
    res.status(200).send({
      message: "User deleted successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Failed to delete user",
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  fetchUserById,
  fetchUsers,
  updateUser,
  deleteUser,
};