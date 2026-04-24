const soap = require('soap'); 
  
const WSDL_URL = 'http://localhost:8000/calculator?wsdl'; 
  
async function main() { 
  try { 
    // Créer le client SOAP 
    const client = await soap.createClientAsync(WSDL_URL); 
     
    console.log('✅ Client SOAP connecté !'); 
    console.log('🚀 Opérations disponibles:', 
Object.keys(client.CalculatorService.CalculatorPort)); 
    console.log('\n--- Tests des opérations ---\n'); 
  
    // Test Addition 
    const addResult = await client.AddAsync({ a: 10, b: 5 }); 
    console.log(`Addition: 10 + 5 = ${addResult[0].result}`); 
  
    // Test Soustraction 
    const subResult = await client.SubtractAsync({ a: 10, b: 3 }); 
    console.log(`Soustraction: 10 - 3 = ${subResult[0].result}`); 
  
    // Test Multiplication 
    const mulResult = await client.MultiplyAsync({ a: 4, b: 7 }); 
    console.log(`Multiplication: 4 × 7 = ${mulResult[0].result}`); 
  
    // Test Division 
    const divResult = await client.DivideAsync({ a: 20, b: 4 }); 
    console.log(`Division: 20 % 3  = ${divResult[0].result}`);


     
       const modResult = await client.ModuloAsync({ a: 20, b: 3 }); 
    console.log(`Modulo: 20 ÷ 4 = ${modResult[0].result}`);


/*
     // Test Division par zéro (erreur) 
    console.log('\n--- Test erreur: Modulo par zéro ---');

  const modResult = await client.ModuloAsync({ a: 20, b: 0 }); 
    console.log(`Modulo: 20 ÷ 0 = ${modResult[0].result}`); 
    // Test Division par zéro (erreur) 
    console.log('\n--- Test erreur: modulo par zéro ---');
*/


    const powResult = await client.PowerAsync({ a: 3, b: -2 }); 
    console.log(`Power: 3 ^ -2 = ${powResult[0].result}`); 




      const CelsiusToFahrenheitres = await client.CelsiusToFahrenheitAsync({ c :20 }); 
    console.log(` CelsiusToFahrenheit 20 = ${CelsiusToFahrenheitres[0].result}`);


      const FahrenheitToCelsiusres = await client.FahrenheitToCelsiusAsync({ f :20 }); 
    console.log(`FahrenheitToCelsius 20  = ${FahrenheitToCelsiusres[0].result}`);


      const CelsiusToKelvinres = await client.CelsiusToKelvinAsync({ c :20 }); 
    console.log(` CelsiusToKelvinres  20 = ${CelsiusToKelvinres[0].result}`);






     try { 
      await client.DivideAsync({ a: 10, b: 1 }); 
    } catch (error) { 
      console.log('❌ Erreur capturée:', 
error.root?.Envelope?.Body?.Fault?.Reason?.Text || error.message); 
    } 
  
  } catch (error) { 
    console.error('Erreur de connexion:', error.message); 
  } 
} 
  
main(); 
