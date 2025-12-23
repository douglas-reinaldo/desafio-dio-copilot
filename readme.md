# 💳 Desafio DIO – Identificação de Bandeira de Cartão

## 📌 Descrição
Projeto desenvolvido para identificar a **bandeira de um cartão de crédito** a partir do número informado.  
O **GitHub Copilot** foi utilizado como assistente de codificação para acelerar o desenvolvimento e auxiliar na criação da lógica.

---

## 🎯 Objetivos de Aprendizagem
- Aplicar JavaScript em um cenário prático;
- Utilizar **expressões regulares (Regex)**;
- Reproduzir e melhorar um projeto proposto;
- Documentar decisões técnicas;
- Usar o **GitHub** para versionamento e publicação.

---

## 🧠 Funcionamento
A função `identifyCardBrand(cardNumber)`:
1. Recebe o número do cartão como string;
2. Remove caracteres não numéricos (considerando dados extraídos de imagem/OCR);
3. Identifica a bandeira usando **Regex**;
4. Retorna um objeto com o campo `bandeira`.