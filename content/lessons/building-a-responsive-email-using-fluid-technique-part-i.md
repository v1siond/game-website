Yesterday we did a responsive email template using media queries; this approach is good if you're targeting specific users, but what if we have users with a wide variety of email clients? For these cases, the fluid technique is the way to go. There are a lot of things to cover, so this topic will be take two episodes.

Even though I said the inline CSS is still the best way to ensure consistency, we didn't use much on our last template. There are a couple of reasons for that: first, because email clients that support media queries also support embedded styles, so it was better to add inline CSS only when necessary— for example, to apply just one property.

But, when our objective is to make the email look good in general, then inline CSS is a must. This doesn't mean we're not going to use embedded styles; it simply means that we have to define everything layout-related inline, to ensure that our email will look right for every user.

Ok, for this example we're going to do a email template for [inside](https://inside.com/), which is a webapp that specializes in providing real news, curated by real humans, about different topics. Just like before, we're going to do our plain text with the needed information:


```
Title: Inside Daily Brief

Preheader: Russian investigation / Save the Children Attack / Qualcomm EU fine / Senator Duckworth


__________Inside Daily Brief___________

Real news, curated by real humans.
------------------------------------------------------------

New one:

- Title: Special Counsel Robert Mueller wants to question President Trump.
- Text: Citing two people familiar with the discussions, CNN said that investigators want to ask Trump about the dismissals of former CIA director James Comey and former national security adviser Michael Flynn...

(Image)

- Share Facebook
- Share Twitter
- Share Gmail
------------------------------

New Two:
Title: At least one person died when gunmen attacked an office of the humanitarian group Save the Children in Afghanistan.
Text: Approximately 14 people were injured, and are receiving treatment at a local hospital. The attack was preceded by the explosion of a car bomb outside the office in Jalalabad, which is about 40 miles from the Pakistani border. After the attackers stormed the office, a gunfight began between the assailants and police, who were helped by Afghan commandos...

(Image)

- Share Facebook
- Share Twitter
- Share Gmail
------------------------------

```

<div data-live="01"></div>


Nice; now we can start building our `html`. Let's take this markup we did yesterday, and leave just the basic structure:

```html

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <!--[if !mso]><!-->
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <!--<![endif]-->
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Wild News</title>
  <style>

  </style>
</head>
<body border="0" cellspacing="0" cellpadding="0" width="100%" style="margin: 0;">
  <table align="center" border="0" cellspacing="0" cellpadding="0" width="100%" class="main-container">
    <tr>
      <td align="center">
        <!-- Email Container -->
        <table border="0" cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <!-- Preheader Text -->
            <td align="center" class="preheader">
              Turtles born / Massive crab migration
            </td>
            <!-- Header -->
            <td align="center" class="background">
              <h1>Logo</h1>
              <h2>Brand Name</h2>
            </td>
          </tr>
          <!-- Content Layout -->

        </table>
      </td>
    </tr>
  </table>
</body>
</html>

```

<div data-live="02"></div>


Now let's change the title, preheader and do the header:

```html
<head>
  ...
  <title>Inside Daily Brief</title>
  <style>

  </style>
  <!--[if (gte mso 9)|(IE)]>
  <style type="text/css">
    table {border-collapse: collapse !important;}
  </style>
  <![endif]-->
</head>
<body border="0" cellspacing="0" cellpadding="0" width="100%" style="margin:0; padding-bottom:0;padding-left:0;padding-right:0;padding-top:0;">
  <center border="0" cellspacing="0" cellpadding="0" width="100%" style="margin:0; padding-bottom:0;padding-left:0;padding-right:0;padding-top:0;table-layout:fixed;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%">
    <table align="center" border="0" cellspacing="0" cellpadding="0" width="100%" style="margin:0;max-width:600px;padding-bottom:0;padding-left:0;padding-right:0;padding-top:0;">
      <tr>
        <td align="center">
          <!-- Email Container -->
          <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin:0; padding-bottom:0;padding-left:0;padding-right:0;padding-top:0;">
            <tr>
              <!-- Preheader Text -->
              <td class="preheader" style="display:none;">
                Russian investigation / Save the Children attack / Qualcomm EU fine / Senator Duckworth
              </td>
              <!-- Header -->
              <td align="center" class="background header">
                <h1><a href="https://inside.com/"><img src="http://www.niemanlab.org/images/inside-logo.png" alt="[ INSIDE ]" width="200px" /></a></h1>
                <h2>Real news, curated by real humans</h2>
              </td>
            </tr>
            <!-- Content Layout -->

          </table>
        </td>
      </tr>
    </table>
  </center>
</body>


```

<div data-live="03"></div>


Ok, let's break down the code:

We changed the title and we added a conditional style tag, which have `border-collapse` set to collapse; this is to ensure that our tables look good in old Outlook clients. It's a good practice to use fallbacks; even though it is repetitive to define properties that override each other, this will ensure that our email looks the same, no matter the support.

Notice that we have `table-layout` in our center tag. This is because we're limiting the width of the table to 600px; by setting it to `fixed`, the table will render faster, because it doesn't have to wait for content to take its size. Also, we set `text-size-adjust` to 100% to avoid text size alterations from mobiles.

Now let's style our header: This will look kind of confusing at first, especially if you haven't worked with inline CSS before, but bear with me and I'll make sure to explain everything in detail.

```html
...
<style>

  .preheader {
    display:none !important;
    font-size:1px;
    line-height:1px;
    max-height:0px;
    max-width:0px;
    mso-hide:all;
    opacity:0;
    overflow::hidden;
    visibility:hidden;
    width:100%;
  }

  .background {
    background-color:#FF5C03;
    margin:0 auto;
    max-width:600px;
    width:100%;
  }

  .logo {
    color:#FFFFFF;
    font-size:40px;
    text-decoration:none;
  }

</style>
...

...
<tr>
  <!-- Preheader Text -->
  <td class="preheader" style="display:none !important;font-size:1px;line-height:1px;max-height:0px;max-width:0px;mso-hide:all;opacity:0;overflow:hidden;visibility:hidden;width:100%;">
    Russian investigation / Save the Children attack / Qualcomm EU fine / Senator Duckworth
  </td>
  <!-- Header -->
  <td>
    <table align="center" class="background header" style="background-color:#FF5C03;margin:0 auto;max-width:600px;padding-bottom:0;padding-left:0;padding-right:0;padding-top:0;width:100%;">
      <tr>
        <td align="center">
          <h1><a class="logo" href="https://inside.com/" style="color:#FFFFFF;font-family:arial;font-size:font-weight:bold;30px;text-decoration:none;">[ <span style="display:inline-block;vertical-align:middle;">INSIDE</span> ]</a></h1>
          <h2 style="color:#FFFFFF;font-size:18px;font-weight:400;">Real news, curated by real humans</h2>
        </td>
      </tr>
    </table>
  </td>
</tr>
...
```

<div data-live="04"></div>


Ok, let's go part by part:

First, we set sans serif as the general font family in the email container. Then, we hide the preheader using display property and various fallbacks. After that, we assign a background-color to our background/header container, and use margin as a fallback for `align:center`, and (of course) we limit the width to `600px`.

We add the class `logo` to the link and change the font family, font-size and color, we also create a span inside of it, and set `display:inline-block;` and `vertical-align:middle;` to it, to center the text vertically.

Lastly, we apply the same styles in the head for the email clients that support it; this is for rendering speed purposes.

Now let's add a “subscribe” button for cases when the email is resent,  as well as an option to view in browser, because the web represents a different user experience.

```html

<!-- Start Buttons -->
<tr>
  <td>
    <table align="center" style="margin:0 auto;max-width:600px;width:100%;">
      <tr>
        <td align="center">
          <a href="#" class="button" style="">Subscribe</a>
          <a href="#" class="button" style="">View in Browser</a>
      </tr>
    </table>
  </td>
</tr>

```

<div data-live="05"></div>


As always, we comment the start of a new section; from there, basically we just copy-pasted our previous table and added the links to a new cell. Now, let’s style it:

```html

.one-column {
  background-color:#F5F5F5;
  margin:0 auto;
  max-width:600px;
  padding-bottom:45px;
  padding-left:0;
  padding-right:0;
  padding-top:45px;
  width:100%;
}

.button {
  background-color:#FF5C03;
  border-radius:8px;
  color:#FFFFFF;
  display:inline-block;
  font-size:18px;
  font-weight:bold;
  line-height:2;
  margin:0 auto;
  text-decoration:none;
  width:200px;
}

<table align="center" style="background-color:#F5F5F5;margin:0 auto;max-width:600px;padding-bottom:45px;padding-left:0;padding-right:0;padding-top:45px;width:100%;" class="one-column">
  <tr>
    <td align="center">
      <a href="#" class="button" style="background-color:#FF5C03;border-radius:8px;color:#FFFFFF;display:inline-block;font-size:18px;font-weight:bold;line-height:2;margin:0 auto;text-decoration:none;width:200px;">Subscribe</a>
      <a href="#" class="button" style="background-color:#FF5C03;border-radius:8px;color:#FFFFFF;display:inline-block;font-size:18px;font-weight:bold;line-height:2;margin:10px auto;text-decoration:none;width:200px;">View in Browser</a>
  </tr>
</table>

```

<div data-live="06"></div>


We changed the logo and header text for the inside category and its description respectively. After that, we added a class `one-column` in our table, and applied a slight background color; we then limited the width to 600px and added a padding on top and bottom.

Notice that we use individual properties instead of shorthands (except for margin); this is also a good practice, since some shorthands can be buggy in some email clients. And also, we use `padding:0` in all our blocks, to avoid any unwanted spaces.

For the buttons, we first convert them in blocks with `inline-block`; instead of padding, we use `line-height` to give height. We already know that our width is limited to `600px`, so it’s better to set a static width for the buttons as well, so we set it to `200px`.

<div data-live="07"></div>


Then, just like before, we add the classes to our styles tag. We’ll stop here for today; tomorrow, we're going to finish the template and talk about important things we need to watch out for in some tricky email clients. See you in the next video!
