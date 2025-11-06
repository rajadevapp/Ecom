const nodemailer = require('nodemailer');

var transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'rajaprasath182@gmail.com',
        //pass: 'Raja@182prasath'
        pass: 'vihfyevnazwzwauc'
    }
});

exports.orderMailSend = (toMail, subject, template)=>{
    var mailOptions = {
        from: 'rajaprasath182@gmail.com',
        to: toMail,
        subject: subject,
        html: template
    };
    
    transporter.sendMail(mailOptions, function(error, info){
        if (error) {
            console.log(error);
        } else {
            console.log('Email sent: ' + info.response);
        }
    });
}