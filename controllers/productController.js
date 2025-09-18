const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.index = async (req, res) => {
  const products = await Product.find().populate('supplierId').sort({ createdAt: -1 });
  res.render('products/index', { products });
};

exports.newForm = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('products/new', { suppliers });
};

exports.create = async (req, res) => {
  try {
    const { name, address, phone, supplierId } = req.body;
    await Product.create({ name, address, phone, supplierId });
    res.redirect('/products');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.editForm = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find();
  if (!product) return res.redirect('/products');
  res.render('products/edit', { product, suppliers });
};

exports.update = async (req, res) => {
  try {
    const { name, address, phone, supplierId } = req.body;
    await Product.findByIdAndUpdate(req.params.id, { name, address, phone, supplierId });
    res.redirect('/products');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.delete = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect('/products');
  } catch (err) {
    res.status(400).send(err.message);
  }
};
