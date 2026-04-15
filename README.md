# 🧠 ShopFast — Software Quality Assurance (SQA) | Quality Gate Enforcement

**Aluno:** Jonatan Mariano da Silva  
**Matrícula:** 2320518  

---

## 🎯 Política de Quality Gate (IEEE 730)

### 🔒 Regra 1 — Bloqueio por Falha de Validação Transacional
Nenhuma funcionalidade que envolva transações financeiras (ex: aplicação de cupom) pode ser promovida para produção sem validação explícita de consistência entre:
- valor final calculado
- saldo disponível do meio de pagamento

**Enforcement automatizado:**
- Pipeline CI bloqueia merge se testes de validação de saldo não existirem ou falharem

---

### 🔒 Regra 2 — Cobertura mínima obrigatória em regras críticas
Qualquer módulo classificado como "core financeiro/logístico" deve possuir cobertura mínima de testes de **90%**

**Enforcement automatizado:**
- Pipeline CI falha automaticamente se coverage < 90%

---

## ⚠️ Sumário Executivo — Gestão de Risco (Matriz PxI)

### 📉 Classificação do incidente:
- **Probabilidade:** Alta (P4) — ausência de validação transacional
- **Impacto:** Crítico (I5) — prejuízo financeiro direto + falha logística massiva

➡️ Classificação final: **RISCO EXTREMO (P4 × I5)**

### 🧠 Mitigação via SQA

A falha ocorreu por ausência de governança preventiva (SQA), permitindo que lógica incompleta fosse promovida.  
Com a aplicação do Quality Gate definido:

- Regras críticas passam a ser obrigatoriamente validadas antes do merge
- O pipeline automatizado impede a promoção de código inconsistente

Isso reduz diretamente o **Change Failure Rate (DORA)** ao eliminar falhas antes da entrada em produção.

---

## 🧩 Código — Regra de Negócio Refatorada (Clean Code)

A lógica foi isolada, removendo dependências externas e garantindo responsabilidade única:

- Validação de cupom
- Cálculo de desconto
- Validação de saldo

Tudo separado e testável.
