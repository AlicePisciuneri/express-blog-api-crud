const menu = require("../data/menuData");

//1 step restituire tutte le pizze INDEX
const index = (req, res) => {
    let filteredMenu = menu;

    // provo a filtrare per ingredient=mozzarella
    if (req.query.ingredient) {
        filteredMenu = menu.filter(pizza => pizza.ingredients.includes(req.query.ingredient));
    }

    res.json(filteredMenu);
};


//step 2 con Show
const show = (req, res) => {
    const { id } = req.params;
    const pizza = menu.find(p => p.id === parseInt(id));

    if (!pizza) {
        return res.status(404).json({
            error: "not found",
            message: "Pizza non trovata",
        });
    }

    res.json(pizza);
};

module.exports = { index, show };
