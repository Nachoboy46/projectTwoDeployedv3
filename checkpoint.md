# checkpoint

Evreything seems to be working good right now. I need to add implement some filters, for sure color filtering because that's what commander is all about (this app supports multiple formats but commander is the most possible so that takes the cake.) I'm also going to add some other filters like cost filtering and type filtering and add a way to copy the decklist to the clipboard for ease of use.

I think the quirkiest thing about the scryfall API is how it organizes it's card data. I've mentioned it before, but the card data can vary depending on the specific aspects of the card, like whether or not it is double sided. I had to account for that in my code to make sure it was able to handle it.