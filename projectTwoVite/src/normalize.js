//This takes raw card data and turns it into an easier to read object. Normalize card data handles a big blob of card data and returns a list, whereas normalize single card does just one at a time, and was built for use with fetch card by id

export async function normalizeCardData(rawData){
    const cards = await Promise.all(
        rawData.data.map(async function (cardObject){
            //const printings = await getCardPrintings(cardObject.prints_search_uri);
            return {
            id:cardObject.id,
            name:cardObject.name,
            printing:cardObject.set,
            text:cardObject.oracle_text,
            colors:cardObject.color_identity,
            cost:cardObject.mana_cost,
            art:cardObject.image_uris?.normal, //question mark is protection for if it has multiple faces
            type:cardObject.type_line,
            //printUri: cardObject.prints_search_uri
            //printings:printings.data
        };
        }));

    return cards;
}

export async function normalizeSingleCard(rawData){
    return {
        id:rawData.id,
        name:rawData.name,
        printing:rawData.set,
        text:rawData.oracle_text,
        colors:rawData.color_identity,
        cost:rawData.mana_cost,
        art:rawData.image_uris?.normal, //question mark is protection for if it has multiple faces
        type:rawData.type_line,
        };

}

