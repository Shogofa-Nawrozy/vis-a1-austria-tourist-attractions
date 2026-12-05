
const svg = d3.select("svg");
const width = +svg.attr("width");
const height = +svg.attr("height");

const margin = { top: 50, right: 30, bottom: 100, left: 70 };
const chartWidth = width - margin.left - margin.right;
const chartHeight = height - margin.top - margin.bottom;


const chart = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

d3.csv("data.csv").then(function(data) {

    data.forEach(d => {
        d.Visitors = +d.Visitors;
    });

    data.sort((a, b) => b.Visitors - a.Visitors);
    const top10 = data.slice(0, 10);

    const x = d3.scaleBand()
        .domain(top10.map(d => d.Place))
        .range([0, chartWidth])
        .padding(0.2);

    const y = d3.scaleLinear()
        .domain([0, d3.max(top10, d => d.Visitors)])
        .nice()
        .range([chartHeight, 0]);

  
    chart.selectAll(".bar")
        .data(top10)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("x", d => x(d.Place))
        .attr("y", d => y(d.Visitors))
        .attr("width", x.bandwidth())
        .attr("height", d => chartHeight - y(d.Visitors))
        .attr("fill", "#69b3a2");

    // x-axis
    const xAxis = d3.axisBottom(x);
    chart.append("g")
        .attr("transform", `translate(0, ${chartHeight})`)
        .call(xAxis)
        .selectAll("text") 
        .attr("transform", "rotate(-40)")
        .style("text-anchor", "end");

    // y-axis
    const yAxis = d3.axisLeft(y)
        .ticks(5);
    chart.append("g")
        .call(yAxis);

    // y-axis label
    svg.append("text")
        .attr("transform", `translate(${margin.left - 80}, ${height / 2}) rotate(-90)`)
        .attr("text-anchor", "middle")
        .style("font-weight", "bold")
        .text("Number of Visitors");

// x-axis label
svg.append("text")
    .attr("transform", `translate(${margin.left + chartWidth / 2}, ${height - margin.bottom + 140})`)
    .attr("text-anchor", "middle")
    .style("font-weight", "bold")
    .text("Tourist Attractions");

    //data labels on top of bars
    chart.selectAll(".label")
        .data(top10)
        .enter()
        .append("text")
        .attr("class", "label")
        .attr("x", d => x(d.Place) + x.bandwidth() / 2)
        .attr("y", d => y(d.Visitors) - 5)
        .attr("text-anchor", "middle")
        .text(d => d.Visitors);
});

// Extend the left bound of the SVG using viewBox so extra space is visible
svg.attr("viewBox", `-70 0 ${width + 70} ${height + 70}`);


