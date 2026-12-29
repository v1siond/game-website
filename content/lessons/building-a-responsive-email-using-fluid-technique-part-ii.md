Yesterday we did the header and added the buttons for our template; now, let's make the news markup and style it, and then I’ll explain each part.

```html
<style>
  .one-column.new {
    background-color:#FFFFFF;
    border-color:#FF5C03;
    border-left:transparent;
    border-right:transparent;
    border-style:solid;
    border-top:transparent;
    border-width:1px;
    padding-bottom:25px;
    padding-top:0;
    width:95%;
  }

  .title {
    color:#282424;
    font-family:verdana, sans-serif;
    font-size:20px;
    font-weight:bold;
    width:95%;
  }

  .text {
    color:#282424;
    font-size:18px;
    text-align:left;
    width:95%;
  }

  .social-icons {
    background-color:#FF5C03;
    border-radius:50%;
    display:inline-block;
    height:50px;
    vertical-align:middle;
    width:50px;
  }

  .social-icons.chain {
    background-color:#FF5C03;
    border-radius:50%;
    display:inline-block;
    height:30px;
    padding:10px;
    vertical-align:middle;
    width:30px;
  }
</style>
<tr>
  <!-- Start Content -->
  <td>
    <table align="center" class="one-column new" style="background-color:#FFFFFF;border-color:#FF5C03;border-left:transparent;border-right:transparent;border-style:solid;border-top:transparent;border-width:1px;margin:0 auto;max-width:600px;padding-bottom:25px;padding-left:0;padding-right:0;padding-top:0;width:95%;">
      <tr>
        <td align="center" style="">
          <h3 style="color:#282424;font-family:verdana, sans-serif;font-size:20px;font-weight:bold;width:95%;text-align:left" class="title">Former USA Gymnastics doctor Larry Nassar has been sentenced to 40 to 175 years in prison.</h3>
           <p style="color:#282424;font-size:18px;line-height:28px;text-align:left;width:95%;" class="text">
During a week-long hearing in a Michigan courtroom, dozens of women and girls <a href="#">testified</a> that Nassar had sexually abused them. Judge Rosemarie Aquilina handed down his sentence on Wednesday, telling Nassar "I've just signed your death warrant." Aquilina said Nassar's "decision to assault was precise, calculated, manipulative, devious, despicable." Right before the sentencing, Nassar briefly apologized to the victims: "An acceptable apology to all of you is impossible to write and convey. I will carry your words with me for the rest of my days." However, Nassar accused the women of lying for attention in a <a href="#">letter</a> to the court last week. "They feel I broke their trust," Nassar wrote, according to <a href="#">excerpts</a> read by the judge. "Hell hath no fury like a woman scorned." Nassar, who was already sentenced to 60 years in prison for child pornography, will face a <a href="#">third sentencing</a> next week over assault crimes in Eaton County, Michigan. - <a href="#">AP</a>
</p>
        </td>
      </tr>
      <tr>
        <td align="center" style="width:100%;">
          <a href="#"><img src="https://ci3.googleusercontent.com/proxy/AfcaREiKYhlZpjTuICWv9fe07HPlrgZvrN32v1gylDqetBIsPO11mwiWIODIcRtOG4kFKdk3WDNXAN8Mn4ry3Yh7G0X7fof6Dro4tl9YYKyzp9cgTeJjVqdRwrdsuhmc6GrgRlR9NIB9qNIiufCnkyEPpn5_9BthpyHx8qTz2tziwSSJVjKxnZx9N_g86GnIRm8X3zJUGXEsXgxmB5PrF9wtU0Q=s0-d-e1-ft#https://dc8gwjuur0w0x.cloudfront.net/sections/pictures/000/029/294/email_x1_ct-larry-nassar-gymnastics-sentencing-20180124-002.jpg?1516818031" alt="Nassar sentencing" width="100%" /></a>
        </td>
      </tr>
      <tr>
        <td align="center" style="display:block;margin-top:15px;width:100%;">
          <a href="#" class="social-icons" style="background-color:#FF5C03;border-radius:50%;display:inline-block;height:50px;vertical-align:middle;width:50px;"><img style="width:100%;" src="https://www.deuxamsterdam.com/wp-content/uploads/2016/10/facebook_logo_transparent_white1.png" alt="Facebook" /></a>
          <a href="#" class="social-icons" style="background-color:#FF5C03;border-radius:50%;display:inline-block;height:50px;vertical-align:middle;width:50px;"><img style="margin-top:-25%;margin-left:-25%;width:150%;" src="http://uploads.webflow.com/56e1a32de7fb13ba11664ed1/56e1a32de7fb13ba11664f18_twitter_resize.png" alt="Twitter" /></a>
          <a href="mailto:" class="social-icons" style="background-color:#FF5C03;border-radius:50%;display:inline-block;height:50px;vertical-align:middle;width:50px;"><img style="width:100%;" src="https://northwestaesthetics.com/wp-content/uploads/2016/12/email-icon-1.png" alt="Gmail" /></a>
          <a href="#" class="social-icons chain" style="background-color:#FF5C03;border-radius:50%;display:inline-block;height:30px;padding:10px;vertical-align:middle;width:30px;"><img style="width:100%;" src="https://www.sfcg.org/wp-content/uploads/2016/12/link-icon-white.png" alt="Inside" /></a>
        </td>
      </tr>
    </table>
  </td>
</tr>

```

<div data-live="01"></div>


Ok, first we define a new table with the classes `one-column new` and override the background color, setting it to white. Then we add a little padding-bottom and a border-bottom. Last, we limit the width to `600px`, and set it to `95%`, just to give the text some space to breathe.

For the title,  we create a class and use a black slightly lighter than `#000000`. We also change the font to Verdana and set the font-size to `20px`. For the text, we use the same black as the title and align the text to the left, setting a `font-size` of `18px`.

For the image, we use a new row, set the width to 100%, and align it to the center.

For the social icons, we define a border radius of 50% and convert the links to blocks with display property; also, we set a height and width of `50px`. Finally, we align the icons vertically, set the size of the image to 100%, and — of course — we add the styles to the head.

Let's copy a couple more news items and add the footer:

```html

<!-- Start Footer -->
<tr>
  <td>
    <table align="center" cellspacing="0" cellpadding="0" style="background-color:#F5F5F5;mso-cellspacing:0;mso-padding-alt: 0 0 0 0;font-family:sans-serif;font-size:12px;margin:0 auto;max-width:600px;padding-bottom:25px;padding-left:0;padding-right:0;padding-top:25px;width:100%;" class="one-column">
    <tr align="center">
      <td align="center" style="display:block;width:90%;">
        <p class="copyright" style="font-style:italic;">Copyright &#169; 2018 Inside.com, All rights reserved.</p>
        <p>Our mailing address is:</p>
        <p>Inside.com <a href="#">767 Bryant St. #203</a>, San Francisco, CA 94107</p>
      </td>
    </tr>
    <tr align="center">
      <td align="center" style="display:block;width:90%;">
        <p>Did someone forward this email to you? <a href="#" class="black-link" style="color:black;font-style:italic;">Head over to inside.com to get your very own free subscription! </a></p>
        <p>You received this email because you subscribed <a href="#">Inside Daily Brief.</a> Click here to <a href="#" class="black-link" style="color:black;font-style:italic;"> unsubscribe from Inside Daily Brief</a> list or  <a href="#" class="black-link “ style="color:black;font-style:italic;">manage your subscriptions.</a></p>
      </td>
    </tr>
  </table>
  </td>
</tr>

```

<div data-live="02"></div>


For the footer we use a table with the class `one-column` with two rows defined inside of it. It's mostly text, with some minor modifications such as font style and color; be sure you remember to encode the special character.

Ok, now we have a responsive email that works on almost every client, but what about those desktop Outlook clients that don’t support `max-width`? Don't worry, there's a solution: we'll add a table with a fixed width of `600px`, which will work fine, because we have all the other nested tables with percent values.

```html

<!-- Start Email Container -->
  <!--[if (gte mso 9)|(IE)]>

  <table align="center" cellspacing="0" cellpadding="0" style="mso-cellspacing:0;mso-padding-alt: 0 0 0 0;margin:0 auto;padding-bottom:0px;padding-left:0;padding-right:0;padding-top:0px;width:600px” >
    <tr>
      <td style="padding-top:0;padding-bottom:0;padding-right:0;padding-left:0;" >
      <![endif]-->
      <!--[if (gte mso 9)|(IE)]>
      </td>
    </tr>
  </table>
<![endif]-->

```

With this we're ready; let's see how our email looks in Gmail:




Now let's see how it looks in Outlook:

Nice!

Now, there's one more thing to do and a couple more important things to keep in mind.

First we have to take care of the DPI scaling. This is a Windows setting to aid readers with visual difficulties; sometimes it causes issues in Outlook 2007-2013 because it transforms some values to `pt` (points) while letting others remain in `px` (pixels). Basically, widths and heights specified in HTML attributes and VML code remain in pixel; the problem is that any other pixel value is converted to point, which affects relative units.

To make sure our email scales properly, we have to add a few modifications. Thanks to Michael Muscat, who  found the solution and posted about it on [Campaign Monitor](https://www.campaignmonitor.com/forums/post/30195/#p30229).

First we add `mso-cellspacing` and `mso-padding-alt` to any tag that has cellspacing and cellpadding defined, also, don't forget to have it defined in all tables.

Secondly, if you have non-percentual tables, you'll want to define the height and width with inline css using px, and also using the attribute, for Gmail.

Finally, adding this code, we can make VML code scale

```html

<html xmlns="http://www.w3.org/1999/xhtml"
 xmlns:v="urn:schemas-microsoft-com:vml"
 xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<!--[if gte mso 9]><xml>
  <o:OfficeDocumentSettings>
    <o:AllowPNG/>
    <o:PixelsPerInch>96</o:PixelsPerInch>
  </o:OfficeDocumentSettings>
</xml><![endif]-->

```

A couple more things to keep in mind, we need to have our images optimized for retina display, a term Apple uses to refer to their high pixel-density displays, "Pixel density" refers to the number of physical pixels that are considered to be a single pixel for display/CSS purposes.

So for example, a 3x pixel density will consider a block of 3x3(9 pixels) to be 1 pixel in CSS, this allows the device to show higher quality images correctly, but it can make images appear more blurry in their native dimensions. If our email contains lots of images, like in our case, I recommend to take the time to be retina friendly.

How can we do that? well, first make sure your images have at least, double the dimensions they will be displayed at, after that, we just need to define the width using the attribute on the image tag, let's add it

Finally, remember to use absolute path for the images, and avoid any flash or javascript, i'm sure we'll use it some day in the future, but for now, just use gif if you want to make things more dynamic. The last thing I want to highlight is, test, test everything you can and more. There are various tools we can use for testing and other purposes, which we will see later.

Summary:

So, this was a fun practice, we learned how to build email templates using the fluid technique, and saw some of the best practices when building email templates for a big variety of email clients, see you in the next video!

<div data-live="05"></div>

