import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, ShoppingCart, Plus, Trash2, Calculator } from 'lucide-react';

interface Ingredient {
  id: number;
  name: string;
  quantity: string;
  unit: string;
}

interface WeeklyRequirement {
  name: string;
  totalQuantity: number;
  unit: string;
}

const SmartCartPrediction: React.FC = () => {
  const [dishName, setDishName] = useState('');
  const [avgPlates, setAvgPlates] = useState('');
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    { id: 1, name: '', quantity: '', unit: 'grams' },
  ]);
  const [weeklyRequirements, setWeeklyRequirements] = useState<WeeklyRequirement[]>([]);

  const handleAddIngredient = () => {
    setIngredients([...ingredients, { id: Date.now(), name: '', quantity: '', unit: 'grams' }]);
  };

  const handleRemoveIngredient = (id: number) => {
    setIngredients(ingredients.filter((ing) => ing.id !== id));
  };

  const handleIngredientChange = (id: number, field: keyof Ingredient, value: string) => {
    setIngredients(
      ingredients.map((ing) => (ing.id === id ? { ...ing, [field]: value } : ing))
    );
  };

  const calculateRequirements = () => {
    const plates = parseFloat(avgPlates);
    if (isNaN(plates) || plates <= 0) {
      alert('Please enter a valid number for average plates sold.');
      return;
    }

    const requirements: WeeklyRequirement[] = ingredients.map((ing) => {
      const quantityPerPlate = parseFloat(ing.quantity);
      if (isNaN(quantityPerPlate) || quantityPerPlate <= 0 || !ing.name) {
        return null;
      }
      return {
        name: ing.name,
        totalQuantity: quantityPerPlate * plates,
        unit: ing.unit,
      };
    }).filter((req): req is WeeklyRequirement => req !== null);

    setWeeklyRequirements(requirements);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="bg-white rounded-xl shadow-sm border border-gray-200"
    >
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <BrainCircuit className="h-5 w-5 mr-2 text-indigo-600" />
          Smart Cart Prediction
        </h3>
        <p className="text-sm text-gray-600 mt-1">Calculate your weekly ingredient needs.</p>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input Form */}
        <div className="space-y-4">
          <div>
            <label htmlFor="dishName" className="block text-sm font-medium text-gray-700 mb-1">Dish Name</label>
            <input
              type="text"
              id="dishName"
              value={dishName}
              onChange={(e) => setDishName(e.target.value)}
              placeholder="e.g., Spicy Chicken Curry"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
            />
          </div>

          <div>
            <label htmlFor="avgPlates" className="block text-sm font-medium text-gray-700 mb-1">Average Weekly Plates Sold</label>
            <input
              type="number"
              id="avgPlates"
              value={avgPlates}
              onChange={(e) => setAvgPlates(e.target.value)}
              placeholder="e.g., 150"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
            />
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Ingredients per Dish</h4>
            <div className="space-y-3">
              {ingredients.map((ing, index) => (
                <div key={ing.id} className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder={`Ingredient ${index + 1}`}
                    value={ing.name}
                    onChange={(e) => handleIngredientChange(ing.id, 'name', e.target.value)}
                    className="flex-grow px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Qty"
                    value={ing.quantity}
                    onChange={(e) => handleIngredientChange(ing.id, 'quantity', e.target.value)}
                    className="w-20 px-2 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                  <select 
                    value={ing.unit}
                    onChange={(e) => handleIngredientChange(ing.id, 'unit', e.target.value)}
                    className="w-24 px-2 py-2 border border-gray-300 rounded-lg text-sm bg-white"
                  >
                    <option>grams</option>
                    <option>kg</option>
                    <option>ml</option>
                    <option>liters</option>
                    <option>pcs</option>
                  </select>
                  <button onClick={() => handleRemoveIngredient(ing.id)} className="p-2 text-gray-400 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <button onClick={handleAddIngredient} className="mt-3 flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800">
              <Plus className="h-4 w-4 mr-1" />
              Add Ingredient
            </button>
          </div>

          <button 
            onClick={calculateRequirements}
            className="w-full flex items-center justify-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-200"
          >
            <Calculator className="h-5 w-5 mr-2" />
            Calculate Weekly Needs
          </button>
        </div>

        {/* Results */}
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h4 className="font-semibold text-gray-800 flex items-center">
            <ShoppingCart className="h-5 w-5 mr-2 text-gray-500" />
            Your Weekly Shopping List
          </h4>
          {weeklyRequirements.length > 0 ? (
            <ul className="mt-4 space-y-3">
              {weeklyRequirements.map((item, index) => (
                <li key={index} className="flex justify-between items-center bg-white p-3 rounded-md border">
                  <span className="font-medium text-gray-800">{item.name}</span>
                  <span className="font-bold text-indigo-600">
                    {item.totalQuantity.toLocaleString()} {item.unit}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>Your calculated ingredient list will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default SmartCartPrediction;
