const soap = require('soap');
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8000;

const calculatorService = {
  CalculatorService: {
    CalculatorPort: {

      Add: function(args) {
        const result = parseFloat(args.a) + parseFloat(args.b);
        return { result };
      },

      Subtract: function(args) {
        const result = parseFloat(args.a) - parseFloat(args.b);
        return { result };
      },

      Multiply: function(args) {
        const result = parseFloat(args.a) * parseFloat(args.b);
        return { result };
      },

      Divide: function(args) {
        if (parseFloat(args.b) === 0) {
          throw {
            Fault: {
              Code: { Value: 'DIVIDE_BY_ZERO' },
              Reason: { Text: 'Division par zéro impossible' }
            }
          };
        }
        const result = parseFloat(args.a) / parseFloat(args.b);
        return { result };
      },

      Modulo: function(args) {
        if (parseFloat(args.b) === 0) {
          throw {
            Fault: {
              Code: { Value: 'Modulo_BY_ZERO' },
              Reason: { Text: 'MODULO par zéro impossible' }
            }
          };
        }
        const result = parseFloat(args.a) % parseFloat(args.b);
        return { result };
      },

      Power: function(args) {
        const result = Math.pow(parseFloat(args.a), parseFloat(args.b));
        return { result };
      },

      CelsiusToFahrenheit: function(args) {
        const result = parseFloat(args.c) * (9 / 5) + 32;
        return { result };
      },

      FahrenheitToCelsius: function(args) {
        const result = (parseFloat(args.f) - 32) * (5 / 9);
        return { result };
      },

      CelsiusToKelvin: function(args) {
        const result = parseFloat(args.c) + 273.15;
        return { result };
      }

    }
  }
};

const wsdlPath = path.join(__dirname, 'calculator.wsdl');
const wsdl = fs.readFileSync(wsdlPath, 'utf8');

app.listen(PORT, function() {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  const server = soap.listen(app, '/calculator', calculatorService, wsdl);
  console.log(`🚀 WSDL disponible sur http://localhost:${PORT}/calculator?wsdl`);
  server.log = function(type, data) {
    console.log(`[${type}]`, data);
  };
});
